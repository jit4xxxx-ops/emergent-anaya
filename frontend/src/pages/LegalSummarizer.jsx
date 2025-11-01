import { useState } from "react";
import LandingView from "@/components/legal/LandingView";
import ProcessingView from "@/components/legal/ProcessingView";
import ResultsView from "@/components/legal/ResultsView";

export const LegalSummarizer = () => {
  const [view, setView] = useState("landing"); // landing, processing, results
  const [documentText, setDocumentText] = useState("");
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleAnalyze = (text) => {
    setDocumentText(text);
    setView("processing");
    
    // Mock processing - detect document type and show appropriate summary
    setTimeout(() => {
      const result = analyzeDocument(text);
      setAnalysisResult(result);
      setView("results");
    }, 8500); // Total pipeline time
  };

  const handleReset = () => {
    setView("landing");
    setDocumentText("");
    setAnalysisResult(null);
  };

  const analyzeDocument = (text) => {
    const lowerText = text.toLowerCase();
    
    // Detect document type - check specific types first before generic keywords
    if (lowerText.includes("employment") || lowerText.includes("employee") || lowerText.includes("employer")) {
      return getEmploymentSummary();
    } else if (lowerText.includes("saas") || lowerText.includes("subscription") || lowerText.includes("software service")) {
      return getSaaSSummary();
    } else if (lowerText.includes("nda") || lowerText.includes("non-disclosure") || lowerText.includes("confidential")) {
      return getNDASummary();
    } else {
      // Default to generic contract
      return getGenericSummary();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {view === "landing" && <LandingView onAnalyze={handleAnalyze} />}
      {view === "processing" && <ProcessingView />}
      {view === "results" && <ResultsView result={analysisResult} onReset={handleReset} />}
    </div>
  );
};

// Mock summaries for different document types
const getNDASummary = () => ({
  docType: "Non-Disclosure Agreement",
  overview: "This is a mutual Non-Disclosure Agreement establishing confidentiality obligations between parties for protecting proprietary information. The agreement includes standard confidentiality terms with moderate risk exposure.",
  keyPoints: [
    "Mutual confidentiality obligations apply to both parties",
    "Definition of confidential information is broadly defined",
    "Non-solicitation clause included for 12 months post-termination",
    "Standard exclusions apply (publicly known information, independently developed)",
    "Breach remedies include injunctive relief and monetary damages"
  ],
  riskFlags: [
    {
      level: "medium",
      title: "Broad Confidentiality Scope",
      description: "The definition of confidential information is very broad and may capture routine business communications."
    },
    {
      level: "low",
      title: "Long Non-Solicitation Period",
      description: "12-month non-solicitation may limit business development opportunities post-agreement."
    }
  ],
  parties: ["TechCorp Industries Inc.", "Innovation Labs LLC"],
  keyDates: ["Effective Date: January 15, 2024", "Term: 3 years", "Termination Notice: 30 days"],
  financialTerms: ["Breach Penalty: Up to $50,000", "No upfront fees", "Legal costs recoverable by prevailing party"]
});

const getSaaSSummary = () => ({
  docType: "SaaS Subscription Agreement",
  overview: "This is a comprehensive Software-as-a-Service agreement governing the use of cloud-based software. The agreement includes standard SaaS terms with notable data ownership and liability limitation clauses.",
  keyPoints: [
    "Auto-renewal clause with 60-day cancellation notice required",
    "Customer retains ownership of data; provider has limited license",
    "99.5% uptime SLA with service credits as sole remedy",
    "Liability capped at 12 months of fees paid",
    "Data export available within 30 days of termination"
  ],
  riskFlags: [
    {
      level: "high",
      title: "Restrictive Liability Cap",
      description: "Liability is capped at last 12 months of fees, which may not cover actual damages from data breaches or service failures."
    },
    {
      level: "medium",
      title: "Auto-Renewal Terms",
      description: "Automatic renewal requires 60-day advance notice to cancel, which could result in unintended renewal."
    },
    {
      level: "low",
      title: "Limited SLA Remedy",
      description: "Service credits are the only remedy for downtime, no refunds or contract termination rights for poor performance."
    }
  ],
  parties: ["CloudTech Solutions Inc. (Provider)", "Digital Ventures Corp (Customer)"],
  keyDates: ["Start Date: February 1, 2024", "Initial Term: 12 months", "Renewal: Annual", "Notice Period: 60 days"],
  financialTerms: ["Monthly Fee: $2,500", "Annual Commitment: $30,000", "Overage: $0.15 per user/month", "Late Fee: 1.5% per month"]
});

const getEmploymentSummary = () => ({
  docType: "Employment Contract",
  overview: "This is a full-time employment agreement outlining compensation, benefits, and post-employment restrictions. The contract includes intellectual property assignment and comprehensive non-compete provisions.",
  keyPoints: [
    "At-will employment with 2-week notice requirement",
    "Comprehensive benefits package includes health, 401k, and equity",
    "All work product automatically assigned to employer",
    "12-month non-compete within 50-mile radius",
    "Confidentiality obligations survive termination indefinitely"
  ],
  riskFlags: [
    {
      level: "high",
      title: "Broad Non-Compete Clause",
      description: "12-month non-compete within 50 miles significantly restricts future employment opportunities in the same field."
    },
    {
      level: "medium",
      title: "Automatic IP Assignment",
      description: "All intellectual property created during employment, even outside work hours, is automatically assigned to employer."
    },
    {
      level: "low",
      title: "Indefinite Confidentiality",
      description: "Confidentiality obligations have no time limit, which is standard but worth noting for future roles."
    }
  ],
  parties: ["TechStartup Inc. (Employer)", "Jane Smith (Employee)"],
  keyDates: ["Start Date: March 1, 2024", "Probation Period: 90 days", "First Review: September 1, 2024"],
  financialTerms: ["Base Salary: $125,000/year", "Signing Bonus: $10,000", "Equity Grant: 5,000 options (4-year vest)", "Annual Bonus: Up to 20% of base"]
});

const getGenericSummary = () => ({
  docType: "Legal Contract",
  overview: "This document appears to be a standard legal agreement between parties. The contract establishes obligations, terms, and conditions governing the relationship between the parties.",
  keyPoints: [
    "Clear definition of obligations for all parties involved",
    "Standard termination and breach provisions included",
    "Dispute resolution through arbitration specified",
    "Governing law and jurisdiction clearly stated",
    "Amendment procedures require written consent from all parties"
  ],
  riskFlags: [
    {
      level: "medium",
      title: "Review Recommended",
      description: "This document type was not specifically recognized. A detailed legal review is recommended to identify specific risks."
    },
    {
      level: "low",
      title: "Arbitration Clause",
      description: "Mandatory arbitration may limit legal remedies available in case of disputes."
    }
  ],
  parties: ["Party A", "Party B"],
  keyDates: ["Effective Date: TBD", "Review Period: 30 days"],
  financialTerms: ["Terms vary based on agreement type", "Standard payment provisions apply"]
});

export default LegalSummarizer;