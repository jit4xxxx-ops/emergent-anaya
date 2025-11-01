import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, CheckCircle2, FileText, Calendar, DollarSign, Users, ArrowLeft, Download } from "lucide-react";

export const ResultsView = ({ result, onReset }) => {
  if (!result) return null;

  const getRiskColor = (level) => {
    switch (level) {
      case "high":
        return "bg-danger/10 text-danger border-danger/30";
      case "medium":
        return "bg-warning/10 text-warning border-warning/30";
      case "low":
        return "bg-success/10 text-success border-success/30";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onReset}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                New Analysis
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h1 className="font-semibold text-foreground">Analysis Complete</h1>
                  <p className="text-xs text-muted-foreground">Anaya AI Factory Cell #1</p>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Summary
            </Button>
          </div>
        </div>
      </header>

      {/* Results Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Document Type Badge */}
        <div className="mb-6">
          <Badge className="text-base px-4 py-2 bg-primary text-primary-foreground">
            <FileText className="w-4 h-4 mr-2" />
            {result.docType}
          </Badge>
        </div>

        {/* Overview Section */}
        <Card className="mb-6 border-border/50 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <CheckCircle2 className="w-6 h-6 text-success" />
              Quick Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base text-foreground leading-relaxed">{result.overview}</p>
          </CardContent>
        </Card>

        {/* Key Points Section */}
        <Card className="mb-6 border-border/50 shadow-md">
          <CardHeader>
            <CardTitle className="text-xl">Key Points</CardTitle>
            <CardDescription>Main terms and conditions identified</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {result.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary/20 transition-colors">
                    <span className="text-sm font-semibold text-primary">{index + 1}</span>
                  </div>
                  <p className="text-foreground leading-relaxed flex-1">{point}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Risk Flags Section */}
        <Card className="mb-6 border-danger/20 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-danger">
              <AlertTriangle className="w-5 h-5" />
              Risk Flags
            </CardTitle>
            <CardDescription>Potential issues and concerns identified</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.riskFlags.map((risk, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${getRiskColor(risk.level)}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="font-semibold text-base">{risk.title}</h4>
                    <Badge variant="outline" className={`text-xs uppercase ${getRiskColor(risk.level)}`}>
                      {risk.level} risk
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed opacity-90">{risk.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Structured Data Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Parties */}
          <Card className="border-border/50 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="w-5 h-5 text-accent" />
                Parties
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.parties.map((party, index) => (
                  <li key={index} className="text-sm text-foreground flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                    {party}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Key Dates */}
          <Card className="border-border/50 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="w-5 h-5 text-primary" />
                Key Dates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.keyDates.map((date, index) => (
                  <li key={index} className="text-sm text-foreground flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    {date}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Financial Terms */}
          <Card className="border-border/50 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <DollarSign className="w-5 h-5 text-success" />
                Financial Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.financialTerms.map((term, index) => (
                  <li key={index} className="text-sm text-foreground flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 flex-shrink-0" />
                    {term}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Footer CTA */}
        <Card className="mt-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <CardContent className="py-8">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold text-foreground">
                Want playbook-aware legal review?
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                This is just the first AI Factory cell. Get comprehensive playbook-driven analysis,
                clause-by-clause review, and custom risk assessment tailored to your specific needs.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary-dark text-primary-foreground"
                  onClick={() => window.open("https://anaya.legal", "_blank")}
                >
                  Visit anaya.legal
                </Button>
                <Button size="lg" variant="outline" onClick={onReset}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Analyze Another Document
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/40 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Powered by <span className="font-semibold text-primary">Anaya AI Factories</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ResultsView;