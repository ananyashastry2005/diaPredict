import { useLocation } from "wouter";
import { 
  ArrowLeft, 
  ShieldCheck, 
  AlertTriangle, 
  Stethoscope, 
  Apple, 
  Dumbbell, 
  GlassWater,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Education() {
  const [_, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setLocation('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2 font-bold text-lg text-primary">
              <Activity className="w-5 h-5" />
              DiaPredict Care
            </div>
          </div>
          <Button variant="outline" onClick={() => setLocation('/dashboard')}>
            Back to Analysis
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Diabetes Education & Management</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Understanding the condition is the first step towards managing it. 
            Explore symptoms, risks, and preventive strategies below.
          </p>
        </div>

        <Tabs defaultValue="prevention" className="space-y-8">
          <div className="flex justify-center">
            <TabsList className="bg-white border border-slate-200 shadow-sm p-1">
              <TabsTrigger value="prevention" className="px-6">Prevention & Care</TabsTrigger>
              <TabsTrigger value="symptoms" className="px-6">Symptoms</TabsTrigger>
              <TabsTrigger value="risks" className="px-6">Risks & Complications</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="prevention" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-emerald-50 border-emerald-100 shadow-sm">
                <CardHeader>
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mb-2 text-emerald-600">
                    <Apple className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-emerald-900">Dietary Changes</CardTitle>
                </CardHeader>
                <CardContent className="text-emerald-800/80 text-sm space-y-2">
                  <p>• Reduce refined carbs and sugars.</p>
                  <p>• Increase fiber intake (vegetables, whole grains).</p>
                  <p>• Practice portion control.</p>
                  <p>• Drink water instead of sugary beverages.</p>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-100 shadow-sm">
                <CardHeader>
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-2 text-blue-600">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-blue-900">Physical Activity</CardTitle>
                </CardHeader>
                <CardContent className="text-blue-800/80 text-sm space-y-2">
                  <p>• Aim for 30 mins of moderate activity daily.</p>
                  <p>• Incorporate strength training twice a week.</p>
                  <p>• Avoid prolonged sitting.</p>
                  <p>• Lose extra weight (even 5-10% helps).</p>
                </CardContent>
              </Card>

              <Card className="bg-violet-50 border-violet-100 shadow-sm">
                <CardHeader>
                  <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center mb-2 text-violet-600">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-violet-900">Medical Monitoring</CardTitle>
                </CardHeader>
                <CardContent className="text-violet-800/80 text-sm space-y-2">
                  <p>• Regular blood sugar checks.</p>
                  <p>• Annual eye and foot exams.</p>
                  <p>• Monitor cholesterol and blood pressure.</p>
                  <p>• Take medication as prescribed.</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Preventive Action Plan</CardTitle>
                <CardDescription>Steps to take immediately if you are at high risk.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-lg">
                  <div className="mt-1 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Consult a Healthcare Provider</h4>
                    <p className="text-sm text-slate-600 mt-1">Get a formal diagnosis using HbA1c test. This tool is for screening only and does not replace a doctor.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start p-4 bg-slate-50 rounded-lg">
                  <div className="mt-1 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Start a Food Log</h4>
                    <p className="text-sm text-slate-600 mt-1">Track what you eat for a week to identify sugar spikes and unhealthy patterns.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="symptoms">
            <Card>
              <CardHeader>
                <CardTitle>Common Symptoms of High Blood Sugar (Hyperglycemia)</CardTitle>
                <CardDescription>If you experience these regularly, consult a doctor.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Frequent Urination (Polyuria)",
                    "Excessive Thirst (Polydipsia)",
                    "Unexplained Weight Loss",
                    "Extreme Hunger",
                    "Blurry Vision",
                    "Slow-healing sores or cuts",
                    "Fatigue and weakness",
                    "Numbness or tingling in hands/feet"
                  ].map((symptom, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                      <span className="text-slate-700 font-medium">{symptom}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="risks">
            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive">Consequences of Uncontrolled Diabetes</CardTitle>
                <CardDescription>Long-term complications if blood sugar is not managed.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Activity className="w-4 h-4" /> Cardiovascular Disease
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Diabetes dramatically increases the risk of various cardiovascular problems, including coronary artery disease with chest pain (angina), heart attack, stroke and narrowing of arteries (atherosclerosis).
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Activity className="w-4 h-4" /> Nerve Damage (Neuropathy)
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Excess sugar can injure the walls of the tiny blood vessels (capillaries) that nourish your nerves, especially in your legs. This can cause tingling, numbness, burning or pain that usually begins at the tips of the toes or fingers.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Activity className="w-4 h-4" /> Kidney Damage (Nephropathy)
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      The kidneys contain millions of tiny blood vessel clusters (glomeruli) that filter waste from your blood. Diabetes can damage this delicate filtering system.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Activity className="w-4 h-4" /> Eye Damage (Retinopathy)
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Diabetes can damage the blood vessels of the retina (diabetic retinopathy), potentially leading to blindness.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}