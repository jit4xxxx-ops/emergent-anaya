import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Check, Loader2 } from "lucide-react";

const PIPELINE_STEPS = [
  { id: 1, label: "Document Received", duration: 0 },
  { id: 2, label: "Parsing Structure", duration: 1500 },
  { id: 3, label: "Extracting Key Sections", duration: 2500 },
  { id: 4, label: "Generating Summary", duration: 3500 },
  { id: 5, label: "Verifying Citations", duration: 1500 },
  { id: 6, label: "Analysis Complete", duration: 0 },
];

export const ProcessingView = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  useEffect(() => {
    let totalDelay = 0;
    
    PIPELINE_STEPS.forEach((step, index) => {
      totalDelay += step.duration;
      setTimeout(() => {
        if (index > 0) {
          setCompletedSteps(prev => [...prev, index - 1]);
        }
        setCurrentStep(index);
      }, totalDelay);
    });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <Card className="w-full max-w-2xl p-8 shadow-2xl border border-border/50">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Processing Document</h2>
          <p className="text-muted-foreground">Our AI factory is analyzing your legal document...</p>
        </div>

        {/* Pipeline Steps */}
        <div className="space-y-4">
          {PIPELINE_STEPS.map((step, index) => {
            const isCompleted = completedSteps.includes(index);
            const isActive = currentStep === index;
            const isPending = index > currentStep;

            return (
              <div
                key={step.id}
                className={`flex items-center gap-4 p-4 rounded-lg border transition-all duration-300 ${
                  isCompleted
                    ? "bg-success/5 border-success/20 animate-slide-in"
                    : isActive
                    ? "bg-primary/5 border-primary/30"
                    : "bg-muted/20 border-border/30"
                }`}
              >
                {/* Status Icon */}
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    isCompleted
                      ? "bg-success text-success-foreground animate-check-bounce"
                      : isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : isActive ? (
                    <Loader2 className="w-5 h-5 animate-spin-slow" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-current" />
                  )}
                </div>

                {/* Step Label */}
                <div className="flex-1">
                  <p
                    className={`font-medium transition-colors ${
                      isCompleted
                        ? "text-success"
                        : isActive
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </p>
                  {isActive && step.duration > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Processing... (~{(step.duration / 1000).toFixed(1)}s)
                    </p>
                  )}
                </div>

                {/* Progress Indicator */}
                {isActive && step.duration > 0 && (
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.2s" }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.4s" }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Factory Info */}
        <div className="mt-8 p-4 rounded-lg bg-muted/30 border border-border/30">
          <p className="text-sm text-center text-muted-foreground">
            <span className="font-semibold text-foreground">AI Factory Cell #1</span> • 
            Processing with multi-stage verification pipeline
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ProcessingView;