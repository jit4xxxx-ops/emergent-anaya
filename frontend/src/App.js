import "@/App.css";
import LegalSummarizer from "@/pages/LegalSummarizer";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App">
      <LegalSummarizer />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;