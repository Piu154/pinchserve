import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { GOOGLE_APPS_SCRIPT_URL } from '../config/sheets';

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  businessCategory: string;
  interestLevel: string;
  additionalComments: string;
  marketingConsent: boolean;
  website: string; // Honeypot field for spam protection
}

type FormErrors = Partial<Record<keyof FormState, string>>;

interface PinchServeLeadResponse {
  type?: string;
  requestToken?: string;
  success?: boolean;
  message?: string;
}

const BUSINESS_CATEGORIES = [
  'Restaurant',
  'Café',
  'Bar',
  'Lounge',
  'Hotel',
  'Other Hospitality Business',
];

const INTEREST_OPTIONS = [
  "Yes, I'd love an introduction.",
  "I'd like to explore a product demonstration.",
  "I'd be interested in an early pilot.",
  'Just keep me updated.',
];

const INITIAL_STATE: FormState = {
  fullName: '',
  businessName: '',
  email: '',
  phone: '',
  businessCategory: '',
  interestLevel: '',
  additionalComments: '',
  marketingConsent: false,
  website: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;
const HIDDEN_IFRAME_NAME = 'pinchserve-lead-target';
const SUBMISSION_TIMEOUT_MS = 20000;

function createRequestToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function InterestForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const hiddenFormRef = useRef<HTMLFormElement | null>(null);
  const tokenInputRef = useRef<HTMLInputElement | null>(null);
  const payloadInputRef = useRef<HTMLInputElement | null>(null);
  const websiteInputRef = useRef<HTMLInputElement | null>(null);

  const activeTokenRef = useRef<string | null>(null);
  const iframeLoadedAfterSubmitRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);
  const messageHandlerRef = useRef<((event: MessageEvent) => void) | null>(null);

  const cleanupPendingSubmission = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (messageHandlerRef.current) {
      window.removeEventListener('message', messageHandlerRef.current);
      messageHandlerRef.current = null;
    }
    activeTokenRef.current = null;
    iframeLoadedAfterSubmitRef.current = false;
  };

  useEffect(() => {
    return () => {
      cleanupPendingSubmission();
    };
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business or establishment name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !PHONE_REGEX.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!form.businessCategory) {
      nextErrors.businessCategory = 'Please select your business category.';
    }
    if (!form.interestLevel) {
      nextErrors.interestLevel = 'Please let us know how you would like to engage.';
    }
    if (!form.marketingConsent) {
      nextErrors.marketingConsent = 'Please confirm your consent to receive updates.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || activeTokenRef.current !== null) return;

    setSubmitError(null);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (
      !hiddenFormRef.current ||
      !tokenInputRef.current ||
      !payloadInputRef.current ||
      !websiteInputRef.current
    ) {
      setSubmitError('Form transport is not ready. Please refresh the page and try again.');
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const requestToken = createRequestToken();
    activeTokenRef.current = requestToken;
    iframeLoadedAfterSubmitRef.current = false;

    const formData = {
      timestamp: new Date().toISOString(),
      fullName: form.fullName.trim(),
      businessName: form.businessName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      businessCategory: form.businessCategory,
      interestLevel: form.interestLevel,
      additionalComments: form.additionalComments.trim(),
      marketingConsent: form.marketingConsent ? 'Yes' : 'No',
    };

    const handleMessage = (event: MessageEvent) => {
      let rawData: unknown = event.data;
      if (typeof rawData === 'string') {
        try {
          rawData = JSON.parse(rawData);
        } catch {
          return;
        }
      }

      const data = rawData as PinchServeLeadResponse | null | undefined;
      if (!data || typeof data !== 'object') return;
      if (data.type !== 'pinchserve-lead-response') return;
      if (!activeTokenRef.current || data.requestToken !== activeTokenRef.current) return;

      cleanupPendingSubmission();
      setIsSubmitting(false);

      if (data.success === true) {
        setIsSubmitted(true);
        setForm(INITIAL_STATE);
      } else {
        setSubmitError(
          typeof data.message === 'string' && data.message.trim()
            ? data.message
            : 'Unable to save your submission. Please try again.'
        );
      }
    };

    messageHandlerRef.current = handleMessage;
    window.addEventListener('message', handleMessage);

    timeoutRef.current = window.setTimeout(() => {
      if (activeTokenRef.current !== requestToken) return;
      const didIframeLoad = iframeLoadedAfterSubmitRef.current;
      cleanupPendingSubmission();
      setIsSubmitting(false);
      setSubmitError(
        didIframeLoad
          ? 'The request reached Google Apps Script, but the iframe confirmation message was blocked by your browser or preview frame. Please open this page in a standalone browser tab and check your Google Sheet.'
          : 'Submission timed out waiting for the hidden iframe response. If you are testing inside an embedded preview, try opening the app URL directly in a new browser tab.'
      );
    }, SUBMISSION_TIMEOUT_MS);

    tokenInputRef.current.value = requestToken;
    payloadInputRef.current.value = JSON.stringify(formData);
    websiteInputRef.current.value = form.website;

    try {
      hiddenFormRef.current.submit();
    } catch (err) {
      cleanupPendingSubmission();
      setIsSubmitting(false);
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : 'Unable to submit the form right now. Please try again.'
      );
    }
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <section id="register" className="py-20 md:py-28 bg-[#EEF3F0] border-b border-[#DCE4DF]">
      {/* Hidden iframe and form for cross-origin Google Apps Script POST + postMessage */}
      <iframe
        name={HIDDEN_IFRAME_NAME}
        title="Lead submission transport"
        aria-hidden="true"
        tabIndex={-1}
        onLoad={() => {
          if (activeTokenRef.current !== null) {
            iframeLoadedAfterSubmitRef.current = true;
          }
        }}
        className="absolute w-0 h-0 border-0 opacity-0 pointer-events-none"
      />
      <form
        ref={hiddenFormRef}
        action={GOOGLE_APPS_SCRIPT_URL}
        method="POST"
        target={HIDDEN_IFRAME_NAME}
        className="absolute w-0 h-0 overflow-hidden opacity-0 pointer-events-none"
        aria-hidden="true"
      >
        <input ref={tokenInputRef} type="hidden" name="requestToken" defaultValue="" />
        <input ref={payloadInputRef} type="hidden" name="payload" defaultValue="" />
        <input ref={websiteInputRef} type="hidden" name="website" defaultValue="" />
      </form>

      <div className="max-w-[1000px] mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#234E40] mb-3">
            Register Your Interest
          </p>
          <h2 className="font-editorial text-3xl md:text-[42px] font-medium text-[#1C2220] leading-[1.14] tracking-[-0.015em] mb-4">
            Is Your Business Ready for Better Service?
          </h2>
          <p className="text-base text-[#56605C] leading-[1.6]">
            Operate a restaurant, café, bar, lounge, or hotel? Share your details for an early introduction.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#DCE4DF] shadow-sm p-6 sm:p-10 md:p-12">
          {isSubmitted ? (
            <div className="py-8 text-center max-w-lg mx-auto" role="status" aria-live="polite">
              <div className="w-14 h-14 rounded-full bg-[#EEF3F0] border border-[#DCE4DF] text-[#234E40] flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#1C2220] mb-3">
                Thank You for Your Interest!
              </h3>
              <p className="text-[15px] md:text-base text-[#56605C] leading-[1.65] mb-7">
                We’re excited to learn more about your business and explore how better service experiences could make a difference.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#234E40] bg-[#EEF3F0] hover:bg-[#E1EAE4] rounded-lg transition-colors"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField('website', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-[#1C2220] mb-2">
                    Full Name <span className="text-[#B6763C]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="e.g., Elena Rossi"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-lg border bg-[#FAF8F4]/60 px-4 py-3 text-[15px] text-[#1C2220] placeholder:text-[#8B918E] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E40]/20 ${
                      errors.fullName
                        ? 'border-[#B43C3C] focus:border-[#B43C3C]'
                        : 'border-[#D8D3C8] hover:border-[#B8B2A4] focus:border-[#234E40]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#B43C3C]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessName" className="block text-sm font-semibold text-[#1C2220] mb-2">
                    Business / Establishment Name <span className="text-[#B6763C]">*</span>
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    required
                    placeholder="e.g., Osteria Veranda"
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    aria-invalid={Boolean(errors.businessName)}
                    className={`w-full rounded-lg border bg-[#FAF8F4]/60 px-4 py-3 text-[15px] text-[#1C2220] placeholder:text-[#8B918E] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E40]/20 ${
                      errors.businessName
                        ? 'border-[#B43C3C] focus:border-[#B43C3C]'
                        : 'border-[#D8D3C8] hover:border-[#B8B2A4] focus:border-[#234E40]'
                    }`}
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 text-xs font-medium text-[#B43C3C]">{errors.businessName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#1C2220] mb-2">
                    Email Address <span className="text-[#B6763C]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="elena@osteriaveranda.com"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-lg border bg-[#FAF8F4]/60 px-4 py-3 text-[15px] text-[#1C2220] placeholder:text-[#8B918E] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E40]/20 ${
                      errors.email
                        ? 'border-[#B43C3C] focus:border-[#B43C3C]'
                        : 'border-[#D8D3C8] hover:border-[#B8B2A4] focus:border-[#234E40]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#B43C3C]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#1C2220] mb-2">
                    Contact Number <span className="text-xs font-normal text-[#56605C]">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 234-5678"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-lg border bg-[#FAF8F4]/60 px-4 py-3 text-[15px] text-[#1C2220] placeholder:text-[#8B918E] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E40]/20 ${
                      errors.phone
                        ? 'border-[#B43C3C] focus:border-[#B43C3C]'
                        : 'border-[#D8D3C8] hover:border-[#B8B2A4] focus:border-[#234E40]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-[#B43C3C]">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="businessCategory" className="block text-sm font-semibold text-[#1C2220] mb-2">
                  Business Category <span className="text-[#B6763C]">*</span>
                </label>
                <select
                  id="businessCategory"
                  name="businessCategory"
                  required
                  value={form.businessCategory}
                  onChange={(e) => updateField('businessCategory', e.target.value)}
                  aria-invalid={Boolean(errors.businessCategory)}
                  className={`w-full rounded-lg border bg-[#FAF8F4]/60 px-4 py-3 text-[15px] text-[#1C2220] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#234E40]/20 ${
                    errors.businessCategory
                      ? 'border-[#B43C3C] focus:border-[#B43C3C]'
                      : 'border-[#D8D3C8] hover:border-[#B8B2A4] focus:border-[#234E40]'
                  }`}
                >
                  <option value="" disabled>
                    Select your hospitality venue type
                  </option>
                  {BUSINESS_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.businessCategory && (
                  <p className="mt-1.5 text-xs font-medium text-[#B43C3C]">{errors.businessCategory}</p>
                )}
              </div>

              <fieldset>
                <legend className="block text-sm font-semibold text-[#1C2220] mb-3">
                  Would you be interested in learning more about PinchServe?{' '}
                  <span className="text-[#B6763C]">*</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INTEREST_OPTIONS.map((option) => {
                    const isSelected = form.interestLevel === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#EEF3F0] border-[#234E40] text-[#1C2220]'
                            : 'bg-[#FAF8F4]/60 border-[#D8D3C8] text-[#333C38] hover:border-[#5C8374]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="interestLevel"
                          value={option}
                          checked={isSelected}
                          onChange={(e) => updateField('interestLevel', e.target.value)}
                          className="mt-0.5 h-4 w-4 accent-[#234E40] shrink-0"
                        />
                        <span className="text-sm font-medium leading-snug">{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.interestLevel && (
                  <p className="mt-2 text-xs font-medium text-[#B43C3C]">{errors.interestLevel}</p>
                )}
              </fieldset>

              <div>
                <label htmlFor="additionalComments" className="block text-sm font-semibold text-[#1C2220] mb-2">
                  Additional Comments <span className="text-xs font-normal text-[#56605C]">(Optional)</span>
                </label>
                <textarea
                  id="additionalComments"
                  name="additionalComments"
                  rows={4}
                  placeholder="Share anything about your venue, team size, or what you hope to improve in guest service..."
                  value={form.additionalComments}
                  onChange={(e) => updateField('additionalComments', e.target.value)}
                  className="w-full rounded-lg border border-[#D8D3C8] hover:border-[#B8B2A4] bg-[#FAF8F4]/60 px-4 py-3 text-[15px] text-[#1C2220] placeholder:text-[#8B918E] transition-colors focus:bg-white focus:border-[#234E40] focus:outline-none focus:ring-2 focus:ring-[#234E40]/20"
                />
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.marketingConsent}
                    onChange={(e) => updateField('marketingConsent', e.target.checked)}
                    aria-invalid={Boolean(errors.marketingConsent)}
                    className="mt-1 h-4 w-4 rounded accent-[#234E40] shrink-0"
                  />
                  <span className="text-sm text-[#4C5551] leading-relaxed">
                    I agree to receive updates and follow-up communication about PinchServe.{' '}
                    <span className="text-[#B6763C]">*</span>
                  </span>
                </label>
                {errors.marketingConsent && (
                  <p className="mt-1.5 text-xs font-medium text-[#B43C3C]">{errors.marketingConsent}</p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-lg bg-[#FDF2F2] border border-[#EBC8C8] text-[#8E2A2A] text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Unable to submit right now</p>
                    <p className="mt-0.5 text-[#8E2A2A]/90">{submitError}</p>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#56605C]">
                  Your details are used solely to respond to your hospitality inquiry.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#234E40] hover:bg-[#1A3B30] disabled:opacity-65 disabled:cursor-not-allowed rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234E40]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Register My Interest
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
