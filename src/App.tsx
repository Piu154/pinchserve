/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IndustrySection } from './components/IndustrySection';
import { BusinessImpact } from './components/BusinessImpact';
import { VisionSection } from './components/VisionSection';
import { BenefitsSection } from './components/BenefitsSection';
import { InterestForm } from './components/InterestForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C2220]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <VisionSection />
        <IndustrySection />
        <BusinessImpact />
        <BenefitsSection />
        <InterestForm />
      </main>
      <Footer />
    </div>
  );
}
