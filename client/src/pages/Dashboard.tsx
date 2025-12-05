import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, 
  AlertCircle, 
  ArrowRight, 
  CheckCircle2, 
  Info, 
  LayoutDashboard, 
  LogOut, 
  ShieldCheck, 
  Stethoscope,
  Printer,
  Brain
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

// Mock AI Prediction Logic
const predictDiabetes = (glucose: number, bmi: number, age: number) => {
  let riskScore = 0;
  const reasons: string[] = [];

  if (glucose > 140) {
    riskScore += 50;
    reasons.push("High Blood Glucose levels (>140 mg/dL)");
  } else if (glucose > 100) {
    riskScore += 20;
    reasons.push("Elevated Glucose levels (Pre-diabetic range)");
  }

  if (bmi > 30) {
    riskScore += 30;
    reasons.push("BMI indicates Obesity (>30)");
  } else if (bmi > 25) {
    riskScore += 10;
    reasons.push("BMI indicates Overweight (>25)");
  }

  if (age > 45) {
    riskScore += 20;
    reasons.push("Age is a risk factor (>45 years)");
  }

  return {
    isDiabetic: riskScore > 40,
    probability: Math.min(Math.max(riskScore, 5), 98), // Clamp between 5% and 98%
    reasons
  };
};

export default function Dashboard() {
  const [_, setLocation] = useLocation();
  const [step, setStep] = useState<'input' | 'processing' | 'result'>('input');
  const [formData, setFormData] = useState({ glucose: '', bmi: '', age: '' });
  const [result, setResult] = useState<{ isDiabetic: boolean; probability: number; reasons: string[] } | null>(null);

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate ML Processing
    setTimeout(() => {
      const prediction = predictDiabetes(
        Number(formData.glucose),
        Number(formData.bmi),
        Number(formData.age)
      );
      setResult(prediction);
      setStep('result');
    }, 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 text-primary font-bold text-xl">
            <Activity className="w-6 h-6" />
            DiaPredict AI
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="secondary" className="w-full justify-start gap-2" onClick={() => setLocation('/dashboard')}>
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => setLocation('/education')}>
            <ShieldCheck className="w-4 h-4" /> Preventive Care
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => setLocation('/education')}>
            <Stethoscope className="w-4 h-4" /> Symptoms & Risks
          </Button>
          {step === 'result' && (
            <Button variant="ghost" className="w-full justify-start gap-2 text-slate-600" onClick={handlePrint}>
              <Printer className="w-4 h-4" /> Print Report
            </Button>
          )}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <Button variant="outline" className="w-full justify-start gap-2 text-slate-500" onClick={() => setLocation('/')}>
            <LogOut className="w-4 h-4" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 md:p-10 overflow-auto">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Patient Diagnostics</h1>
              <p className="text-slate-500 mt-2">Enter patient metrics for AI-powered diabetes risk assessment.</p>
            </div>
            <div className="text-right">
              <div className="hidden sm:block">
                <div className="text-sm font-medium text-slate-900">Dr. Alex Morgan</div>
                <div className="text-xs text-slate-500">Endocrinology Dept.</div>
              </div>
              {step === 'result' && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2 gap-2 no-print"
                  onClick={handlePrint}
                >
                  <Printer className="w-4 h-4" /> Print Report
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Input Section */}
            <Card className="md:col-span-5 shadow-lg border-none glass-panel h-fit">
              <CardHeader>
                <CardTitle>Patient Vitals</CardTitle>
                <CardDescription>Input the 3 key parameters from blood report.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePredict} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="glucose">Glucose Level (mg/dL)</Label>
                    <Input 
                      id="glucose" 
                      type="number" 
                      placeholder="e.g. 105" 
                      value={formData.glucose}
                      onChange={(e) => setFormData({...formData, glucose: e.target.value})}
                      className="bg-white/50"
                      required
                      min="0"
                      max="500"
                    />
                    <div className="text-xs text-slate-400">Normal range: 70-99 mg/dL</div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bmi">BMI (Body Mass Index)</Label>
                    <Input 
                      id="bmi" 
                      type="number" 
                      step="0.1"
                      placeholder="e.g. 24.5" 
                      value={formData.bmi}
                      onChange={(e) => setFormData({...formData, bmi: e.target.value})}
                      className="bg-white/50"
                      required
                      min="10"
                      max="60"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age">Age (Years)</Label>
                    <Input 
                      id="age" 
                      type="number" 
                      placeholder="e.g. 45" 
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      className="bg-white/50"
                      required
                      min="1"
                      max="120"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full mt-4 no-print" 
                    disabled={step === 'processing'}
                  >
                    {step === 'processing' ? 'Analyzing Vitals...' : 'Run Analysis'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Results Section */}
            <div className="md:col-span-7">
              <AnimatePresence mode="wait">
                
                {step === 'input' && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center p-10 border-2 border-dashed border-slate-200 rounded-xl bg-white/30"
                  >
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                      <Activity className="w-8 h-8 text-slate-300" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-600">Ready to Analyze</h3>
                    <p className="text-sm text-slate-400 max-w-xs mt-2">
                      Enter patient data on the left to generate a risk assessment report.
                    </p>
                  </motion.div>
                )}

                {step === 'processing' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="h-full flex flex-col items-center justify-center text-center p-10 bg-white rounded-xl shadow-sm"
                  >
                    <div className="relative w-24 h-24 mb-6">
                      <motion.div 
                        className="absolute inset-0 border-4 border-primary/20 rounded-full"
                      />
                      <motion.div 
                        className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center text-primary font-bold text-lg">
                        AI
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800">Processing Data</h3>
                    <p className="text-slate-500 mt-2">Running XGBoost Classifier Model v2.1...</p>
                  </motion.div>
                )}

                {step === 'result' && result && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <Card className={`border-l-4 ${result.isDiabetic ? 'border-l-destructive shadow-red-100' : 'border-l-emerald-500 shadow-emerald-100'} shadow-lg`}>
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded uppercase tracking-wider">Result</span>
                          <span className="text-xs text-slate-400">Confidence: {result.probability}%</span>
                        </div>
                        <CardTitle className={`text-3xl ${result.isDiabetic ? 'text-destructive' : 'text-emerald-600'}`}>
                          {result.isDiabetic ? 'High Risk Detected' : 'Low Risk Detected'}
                        </CardTitle>
                        <div className="flex justify-between items-start gap-4">
                          <CardDescription className="text-base">
                            {result.isDiabetic 
                              ? 'The patient shows strong indicators of Diabetes based on the provided metrics.' 
                              : 'The patient vitals are within a healthy range, showing low probability of Diabetes.'}
                          </CardDescription>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="sm:hidden no-print shrink-0"
                            onClick={handlePrint}
                          >
                            <Printer className="w-5 h-5 text-slate-500" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span className="font-medium text-slate-700">Risk Probability Score</span>
                              <span className="font-bold text-slate-900">{result.probability}%</span>
                            </div>
                            <Progress value={result.probability} className={`h-3 ${result.isDiabetic ? 'bg-red-100' : 'bg-emerald-100'}`} />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Model Info Section */}
                    <Card>
                      <CardHeader className="pb-3">
                         <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                           <Brain className="w-4 h-4" />
                           Model Architecture: XGBoost Ensemble
                         </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="grid grid-cols-3 gap-4 text-center text-xs text-slate-600">
                           <div className="p-2 bg-slate-50 rounded border border-slate-100">
                             <div className="font-bold text-slate-900 mb-1">98.2%</div>
                             <div>Accuracy</div>
                           </div>
                           <div className="p-2 bg-slate-50 rounded border border-slate-100">
                             <div className="font-bold text-slate-900 mb-1">0.95</div>
                             <div>F1 Score</div>
                           </div>
                           <div className="p-2 bg-slate-50 rounded border border-slate-100">
                             <div className="font-bold text-slate-900 mb-1">v2.1.4</div>
                             <div>Version</div>
                           </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Explainability Section */}
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Info className="w-5 h-5 text-primary" />
                          Analysis Breakdown
                        </CardTitle>
                        <CardDescription>Why did the AI make this prediction?</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {result.reasons.length > 0 ? (
                          <ul className="space-y-3">
                            {result.reasons.map((reason, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
                                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div className="flex items-center gap-3 text-sm text-emerald-700 bg-emerald-50 p-3 rounded-lg">
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                            All vital signs appear normal.
                          </div>
                        )}
                      </CardContent>
                      <CardFooter className="no-print">
                        <Button 
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                          onClick={() => setLocation('/education')}
                        >
                          View Preventive Measures <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}