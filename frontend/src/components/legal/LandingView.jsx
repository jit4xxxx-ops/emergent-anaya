import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { FileText, Zap, Shield, ArrowRight, Upload, File, X } from "lucide-react";
import { toast } from "sonner";

export const LandingView = ({ onAnalyze }) => {
  const [documentText, setDocumentText] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const fileInputRef = useRef(null);

  const handleSample = (sampleType) => {
    const samples = {
      nda: `NON-DISCLOSURE AGREEMENT

This Non-Disclosure Agreement ("Agreement") is entered into as of January 15, 2024, by and between TechCorp Industries Inc., a Delaware corporation ("Disclosing Party"), and Innovation Labs LLC, a California limited liability company ("Receiving Party").

WHEREAS, the parties wish to explore a potential business relationship and need to exchange confidential and proprietary information;

NOW, THEREFORE, in consideration of the mutual covenants and agreements contained herein, the parties agree as follows:

1. CONFIDENTIAL INFORMATION
For purposes of this Agreement, "Confidential Information" shall mean any and all technical and non-technical information disclosed by either party, including but not limited to: trade secrets, proprietary information, business plans, financial information, customer lists, software code, algorithms, and any other information marked as confidential.

2. OBLIGATIONS
The Receiving Party agrees to: (a) maintain the confidentiality of all Confidential Information; (b) not disclose such information to any third party without prior written consent; (c) use the information solely for the purpose of evaluating the potential business relationship.

3. TERM
This Agreement shall remain in effect for a period of three (3) years from the Effective Date. The obligations of confidentiality shall survive termination for an additional two (2) years.

4. NON-SOLICITATION
During the term of this Agreement and for twelve (12) months following termination, neither party shall solicit or hire employees of the other party without prior written consent.

5. REMEDIES
The parties acknowledge that breach of this Agreement may cause irreparable harm and that monetary damages may be insufficient. Therefore, in addition to any other remedies available at law or in equity, the non-breaching party shall be entitled to seek injunctive relief. Breach penalties may include damages up to $50,000.

6. GENERAL PROVISIONS
This Agreement shall be governed by the laws of the State of California. Any disputes shall be resolved through binding arbitration in San Francisco, California.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.`,
      saas: `SOFTWARE AS A SERVICE SUBSCRIPTION AGREEMENT

This SaaS Subscription Agreement ("Agreement") is entered into as of February 1, 2024, between CloudTech Solutions Inc., a Delaware corporation ("Provider"), and Digital Ventures Corp, a New York corporation ("Customer").

RECITALS
Provider offers cloud-based software services, and Customer desires to subscribe to such services under the terms set forth herein.

1. SUBSCRIPTION SERVICES
Provider grants Customer a non-exclusive, non-transferable right to access and use the SaaS platform (the "Services") during the Subscription Term for Customer's internal business purposes only.

2. SUBSCRIPTION TERM AND RENEWAL
The initial subscription term is twelve (12) months commencing on the Start Date ("Initial Term"). This Agreement will automatically renew for successive twelve-month periods unless either party provides written notice of non-renewal at least sixty (60) days prior to the end of the then-current term.

3. FEES AND PAYMENT
Customer shall pay Provider a monthly subscription fee of $2,500, payable in advance. Total annual commitment: $30,000. Overage charges of $0.15 per additional user per month will apply. Late payments will incur a fee of 1.5% per month.

4. DATA OWNERSHIP AND LICENSE
Customer retains all rights, title, and interest in and to Customer Data. Customer grants Provider a limited license to use Customer Data solely to provide the Services. Provider shall not use Customer Data for any other purpose without Customer's express written consent.

5. SERVICE LEVEL AGREEMENT
Provider guarantees 99.5% uptime measured monthly. If Provider fails to meet the SLA, Customer's sole and exclusive remedy shall be service credits calculated as follows: 95-99.5% uptime = 10% credit; 90-95% uptime = 25% credit; below 90% = 50% credit.

6. DATA EXPORT AND TERMINATION
Upon termination, Customer may export all Customer Data within thirty (30) days. After this period, Provider may delete all Customer Data.

7. LIMITATION OF LIABILITY
IN NO EVENT SHALL PROVIDER'S TOTAL LIABILITY EXCEED THE AMOUNT PAID BY CUSTOMER IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM. Provider shall not be liable for any indirect, incidental, special, or consequential damages.

8. INTELLECTUAL PROPERTY
Provider retains all rights to the Services and underlying technology. No rights are granted except as expressly set forth herein.

9. GOVERNING LAW
This Agreement shall be governed by the laws of the State of Delaware.`,
      employment: `EMPLOYMENT AGREEMENT

This Employment Agreement ("Agreement") is entered into as of March 1, 2024, between TechStartup Inc., a Delaware corporation ("Employer"), and Jane Smith, an individual ("Employee").

WHEREAS, Employer desires to employ Employee, and Employee desires to accept such employment, under the terms and conditions set forth herein.

1. POSITION AND DUTIES
Employee is hereby employed in the position of Senior Software Engineer. Employee shall report to the Chief Technology Officer and perform such duties as are customarily associated with such position. This is a full-time position requiring Employee's full business time and attention.

2. EMPLOYMENT TERM
Employment shall commence on March 1, 2024 ("Start Date"). This is an at-will employment relationship, and either party may terminate the relationship at any time, with or without cause, upon two (2) weeks' written notice.

3. COMPENSATION AND BENEFITS
- Base Salary: $125,000 per year, paid bi-weekly
- Signing Bonus: $10,000, paid with first paycheck, subject to 1-year clawback if Employee voluntarily terminates within first year
- Equity Compensation: 5,000 stock options with a 4-year vesting schedule (25% after one year, then monthly vesting)
- Annual Performance Bonus: Eligible for up to 20% of base salary based on individual and company performance
- Benefits: Health insurance, dental, vision, 401(k) with 4% company match, unlimited PTO policy

4. PROBATIONARY PERIOD
The first ninety (90) days of employment shall be considered a probationary period. During this time, either party may terminate employment without notice.

5. INTELLECTUAL PROPERTY ASSIGNMENT
Employee agrees that all inventions, discoveries, developments, and works of authorship ("Work Product") conceived, developed, or created by Employee during employment, whether during or outside normal working hours, shall be the sole and exclusive property of Employer. Employee hereby assigns all rights, title, and interest in such Work Product to Employer.

6. CONFIDENTIALITY
Employee acknowledges that during employment, Employee will have access to and learn about Confidential Information. Employee agrees to hold all Confidential Information in strict confidence and not to disclose such information to any third party. This obligation shall survive termination of employment indefinitely.

7. NON-COMPETE AND NON-SOLICITATION
During employment and for twelve (12) months following termination, Employee shall not:
(a) Directly or indirectly engage in any business that competes with Employer within a fifty (50) mile radius of Employer's offices
(b) Solicit or attempt to solicit any employee, customer, or client of Employer
(c) Accept employment with any competitor of Employer

8. TERMINATION
Upon termination, Employee shall: (a) return all Employer property; (b) cooperate with any transition activities; (c) continue to abide by confidentiality and non-compete obligations.

9. GOVERNING LAW
This Agreement shall be governed by the laws of the State of California.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.`
    };
    setDocumentText(samples[sampleType]);
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileType = file.name.split('.').pop().toLowerCase();
    const supportedTypes = ['pdf', 'docx', 'txt'];

    if (!supportedTypes.includes(fileType)) {
      toast.error('Unsupported file type', {
        description: 'Please upload a PDF, DOCX, or TXT file.'
      });
      return;
    }

    setUploadedFile(file);
    setIsExtracting(true);
    toast.info('Extracting text from document...', {
      description: `Processing ${file.name}`
    });

    try {
      let extractedText = '';

      if (fileType === 'txt') {
        extractedText = await extractTextFromTxt(file);
      } else if (fileType === 'pdf') {
        extractedText = await extractTextFromPdf(file);
      } else if (fileType === 'docx') {
        extractedText = await extractTextFromDocx(file);
      }

      if (extractedText.trim()) {
        setDocumentText(extractedText);
        toast.success('Document uploaded successfully!', {
          description: `Extracted ${extractedText.length} characters`
        });
      } else {
        toast.error('No text found in document', {
          description: 'The document appears to be empty or unreadable.'
        });
        setUploadedFile(null);
      }
    } catch (error) {
      console.error('Error extracting text:', error);
      toast.error('Failed to extract text', {
        description: error.message || 'Could not read the document. Please try another file.'
      });
      setUploadedFile(null);
    } finally {
      setIsExtracting(false);
    }
  };

  const extractTextFromTxt = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(new Error('Failed to read text file'));
      reader.readAsText(file);
    });
  };

  const extractTextFromPdf = async (file) => {
    try {
      // Import pdfjs-dist
      const pdfjsLib = await import('pdfjs-dist');
      
      // Set worker source - use the correct path for pdfjs-dist
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

      // Read file as array buffer
      const arrayBuffer = await file.arrayBuffer();
      
      // Load the PDF document
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;
      
      let fullText = '';
      
      // Extract text from each page
      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();
        
        // Combine all text items
        const pageText = textContent.items
          .map(item => item.str)
          .join(' ');
        
        fullText += pageText + '\n\n';
      }
      
      return fullText.trim();
    } catch (error) {
      console.error('PDF extraction error:', error);
      throw new Error('Failed to extract text from PDF: ' + error.message);
    }
  };

  const extractTextFromDocx = async (file) => {
    try {
      const mammoth = await import('mammoth');
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      return result.value;
    } catch (error) {
      throw new Error('Failed to extract text from DOCX: ' + error.message);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setDocumentText('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const file = e.dataTransfer.files[0];
    if (file) {
      // Create a fake event object to reuse handleFileUpload
      handleFileUpload({ target: { files: [file] } });
    }
  };


  const handleAnalyze = () => {
    if (documentText.trim()) {
      onAnalyze(documentText);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Anaya AI</h1>
              <p className="text-xs text-muted-foreground">Factory Cell #1</p>
            </div>
          </div>
          <a 
            href="https://anaya.legal" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-primary hover:text-primary-light transition-colors"
          >
            anaya.legal →
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Zap className="w-4 h-4" />
            AI Factory Workflow Demo
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Legal Document
            <span className="block gradient-text mt-2">Summarizer</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Parse → Chunk → Summarize → Verify
          </p>

          {/* Pipeline Preview */}
          <div className="flex items-center justify-center gap-3 pt-4 flex-wrap">
            {["Parse", "Extract", "Summarize", "Verify"].map((step, idx) => (
              <div key={step} className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted/50 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                  {step}
                </div>
                {idx < 3 && <ArrowRight className="w-4 h-4 text-muted-foreground/40" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Input Section */}
      <section className="container mx-auto px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <Card className="p-6 shadow-lg border border-border/50">
            <div className="space-y-6">
              {/* Sample Buttons */}
              <div className="flex gap-3 flex-wrap">
                <p className="text-sm text-muted-foreground w-full mb-2">Try a sample document:</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSample("nda")}
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  NDA Agreement
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSample("saas")}
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  SaaS Contract
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSample("employment")}
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Employment Agreement
                </Button>
              </div>

              {/* Upload or Paste Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">
                    Upload or paste your legal document:
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isExtracting}
                    className="hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {isExtracting ? 'Extracting...' : 'Upload File'}
                  </Button>
                </div>

                {/* Uploaded File Badge */}
                {uploadedFile && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-accent/10 border border-accent/30">
                    <File className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm text-foreground flex-1 truncate">
                      {uploadedFile.name}
                    </span>
                    <button
                      onClick={handleRemoveFile}
                      className="p-1 hover:bg-accent/20 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                    </button>
                  </div>
                )}

                {/* Drag & Drop Zone / Textarea */}
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className="relative"
                >
                  <Textarea
                    placeholder="Paste your contract, agreement, judgment, or any legal document here...\n\nOr drag and drop a PDF, DOCX, or TXT file.\n\nThe AI will analyze the structure, extract key information, and provide a comprehensive summary with risk highlights."
                    value={documentText}
                    onChange={(e) => setDocumentText(e.target.value)}
                    disabled={isExtracting}
                    className="min-h-[300px] font-mono text-sm resize-y"
                  />
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{documentText.length} characters</span>
                  <span>Supports PDF, DOCX, TXT • Contracts, NDAs, Agreements</span>
                </div>
              </div>

              {/* Analyze Button */}
              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary-dark text-primary-foreground font-semibold text-base py-6 shadow-elegant transition-all"
                onClick={handleAnalyze}
                disabled={!documentText.trim()}
              >
                <Zap className="w-5 h-5 mr-2" />
                Analyze Document
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Smart Parsing</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Automatically detects document structure and extracts key sections
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground">AI Analysis</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Generates summaries with key points and risk identification
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-[hsl(var(--success))]" />
              </div>
              <h3 className="font-semibold text-foreground">Verified Output</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cross-references findings for accuracy and completeness
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by <span className="font-semibold text-primary">Anaya AI Factories</span> • 
            Want playbook-aware legal review? Visit{" "}
            <a href="https://anaya.legal" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              anaya.legal
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingView;