import { useState } from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import TabBar from "./components/TabBar";
import PAYECalculator from "./components/PAYECalculator";
import VATChecker from "./components/VATChecker";
import WHTSection from "./components/WHTSection";

function Footer() {
  return (
    <footer className="mt-12 pb-6 pt-6 border-t border-[#E5E7EB] text-center space-y-1">
      <p className="text-xs text-[#9CA3AF]">Built by Adeyanju Fuhad</p>
      <p className="text-xs text-[#9CA3AF]">
        Proof of concept for TaxBridge &mdash; Nigeria&apos;s AI Tax Compliance Platform
      </p>
      <p className="text-xs text-[#9CA3AF]">
        For guidance only. Consult a tax professional for official advice.
      </p>
    </footer>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("paye");

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Navbar />
      <div className="h-14" aria-hidden="true" />
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-xl mx-auto px-4 pt-5 pb-24">
        {activeTab === "paye" && <PAYECalculator />}
        {activeTab === "vat"  && <VATChecker />}
        {activeTab === "wht"  && <WHTSection />}
        <Footer />
      </main>
    </div>
  );
}
