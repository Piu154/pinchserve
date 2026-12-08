/**
 * PINCHSERVE — Google Apps Script Web App for Lead Collection (Hidden Form + iframe postMessage)
 *
 * Sheet Columns (Row 1 headers):
 * Timestamp | Full Name | Business Name | Email | Phone | Business Category | Interest Level | Additional Comments | Marketing Consent
 */

const SPREADSHEET_ID = '1eU2ur-jITa0dLfr79NJeyqyeiiLu6Ut7hPvhZAQ7cPo';
const SHEET_NAME = 'Leads';

function doPost(e) {
  const params = (e && e.parameter) || {};
  const requestToken = String(params.requestToken || '');
  const website = String(params.website || '').trim();

  try {
    // Basic honeypot spam protection
    if (website !== '') {
      return createPostMessageHtml(requestToken, true, 'Submission received.');
    }

    const rawPayload = params.payload || (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(rawPayload);

    const fullName = String(data.fullName || '').trim();
    const businessName = String(data.businessName || '').trim();
    const email = String(data.email || '').trim();
    const phone = String(data.phone || '').trim();
    const businessCategory = String(data.businessCategory || '').trim();
    const interestLevel = String(data.interestLevel || '').trim();
    const additionalComments = String(data.additionalComments || '').trim();
    const marketingConsent = String(data.marketingConsent || '').trim();

    if (!fullName || !businessName || !email || !businessCategory || !interestLevel) {
      return createPostMessageHtml(requestToken, false, 'Missing required lead fields.');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      return createPostMessageHtml(requestToken, false, 'Invalid email address.');
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Full Name',
        'Business Name',
        'Email',
        'Phone',
        'Business Category',
        'Interest Level',
        'Additional Comments',
        'Marketing Consent',
      ]);
    }

    sheet.appendRow([
      new Date(),
      fullName,
      businessName,
      email,
      phone,
      businessCategory,
      interestLevel,
      additionalComments,
      marketingConsent || 'Yes',
    ]);

    return createPostMessageHtml(requestToken, true, 'Lead saved successfully.');
  } catch (error) {
    return createPostMessageHtml(
      requestToken,
      false,
      error && error.message ? error.message : 'Unexpected server error.'
    );
  }
}

function createPostMessageHtml(requestToken, success, message) {
  const responsePayload = JSON.stringify({
    type: 'pinchserve-lead-response',
    requestToken: requestToken,
    success: Boolean(success),
    message: String(message || ''),
  }).replace(/</g, '\\u003c');

  const html =
    '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body><script>' +
    '(function(){' +
    'var msg=' + responsePayload + ';' +
    'var w=window;' +
    'while(w&&w.parent&&w.parent!==w){' +
    'w=w.parent;' +
    'try{w.postMessage(msg,"*");}catch(e){}' +
    '}' +
    '})();' +
    '</script></body></html>';

  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(
    HtmlService.XFrameOptionsMode.ALLOWALL
  );
}
