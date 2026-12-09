/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IssuesSection } from './components/IssuesSection';
import { BusinessImpact } from './components/BusinessImpact';
import { HowWeHelpSection } from './components/HowWeHelpSection';
import { InterestForm } from './components/InterestForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0A0B0A] text-[#F5F2EB]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <IssuesSection />
        <BusinessImpact />
        <HowWeHelpSection />
        <InterestForm />
      </main>
      <Footer />
    </div>
  );
}
