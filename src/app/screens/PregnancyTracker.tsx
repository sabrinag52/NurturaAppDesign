import { useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { Baby, Heart, Calendar, CheckCircle2, Circle } from "lucide-react";
import { motion } from "motion/react";

export function PregnancyTracker() {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleCheck = (id: number) => {
    const newSet = new Set(checkedItems);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setCheckedItems(newSet);
  };

  const babyDevelopment = [
    "Baby can hear sounds from outside",
    "Developing taste buds",
    "Regular sleep-wake cycles",
    "Growing hair and nails",
    "Practicing breathing movements",
  ];

  const motherChanges = [
    "Increased appetite",
    "Round ligament pain",
    "Darkening of skin patches",
    "Baby movements more noticeable",
    "Possible back pain",
  ];

  const trimesterChecklist = [
    { id: 1, task: "Schedule glucose screening test", trimester: 2 },
    { id: 2, task: "Start thinking about baby names", trimester: 2 },
    { id: 3, task: "Tour birthing facilities", trimester: 2 },
    { id: 4, task: "Start prenatal classes", trimester: 2 },
    { id: 5, task: "Create baby registry", trimester: 2 },
    { id: 6, task: "Plan maternity leave", trimester: 2 },
  ];

  return (
    <div className="min-h-screen bg-[#fdfcfb] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#e8b4b8] to-[#e8b4b8]/80 px-6 pt-12 pb-8 rounded-b-[2rem]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mb-2 text-3xl text-white">Pregnancy Tracker</h1>
          <p className="text-white/90 text-sm">Your journey at a glance</p>
        </motion.div>
      </div>

      <div className="px-6 -mt-4">
        {/* Week Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="mb-1 text-2xl text-[#2d2d2d]">Week 24</h2>
                <p className="text-sm text-[#8a8a8a]">
                  16 weeks to go • Due: Aug 15, 2026
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#e8b4b8] to-[#f4c2b0] flex items-center justify-center mb-1">
                  <Baby className="w-8 h-8 text-white" />
                </div>
                <Badge
                  variant="secondary"
                  className="bg-[#e6d5e8]/30 text-[#5d5d5d] text-xs"
                >
                  2nd Trimester
                </Badge>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-[#5d5d5d]">Progress</span>
                <span className="text-[#5d5d5d]">60%</span>
              </div>
              <Progress value={60} className="h-3" />
            </div>
          </Card>
        </motion.div>

        {/* Tabs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="baby" className="mb-6">
            <TabsList className="grid w-full grid-cols-3 mb-6 bg-[#f5ebe8]">
              <TabsTrigger
                value="baby"
                className="data-[state=active]:bg-white"
              >
                Baby
              </TabsTrigger>
              <TabsTrigger
                value="mother"
                className="data-[state=active]:bg-white"
              >
                You
              </TabsTrigger>
              <TabsTrigger
                value="checklist"
                className="data-[state=active]:bg-white"
              >
                To-Do
              </TabsTrigger>
            </TabsList>

            <TabsContent value="baby" className="space-y-4">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#e8b4b8]/20 flex items-center justify-center">
                    <Baby className="w-5 h-5 text-[#e8b4b8]" />
                  </div>
                  <div>
                    <h3 className="text-[#2d2d2d]">Baby Development</h3>
                    <p className="text-sm text-[#8a8a8a]">
                      Size of a papaya (~30 cm)
                    </p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {babyDevelopment.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-[#5d5d5d]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#c8d5c1] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </TabsContent>

            <TabsContent value="mother" className="space-y-4">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#f4c2b0]/20 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-[#f4c2b0]" />
                  </div>
                  <div>
                    <h3 className="text-[#2d2d2d]">Your Body Changes</h3>
                    <p className="text-sm text-[#8a8a8a]">
                      What to expect this week
                    </p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {motherChanges.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-[#5d5d5d]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#e8b4b8] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </TabsContent>

            <TabsContent value="checklist" className="space-y-3">
              {trimesterChecklist.map((item) => (
                <Card
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`p-4 cursor-pointer transition-all ${
                    checkedItems.has(item.id) ? "opacity-60" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        checkedItems.has(item.id)
                          ? "border-[#c8d5c1] bg-[#c8d5c1]"
                          : "border-[#d0d0d0]"
                      }`}
                    >
                      {checkedItems.has(item.id) && (
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <span
                      className={`text-sm flex-1 ${
                        checkedItems.has(item.id)
                          ? "line-through text-[#8a8a8a]"
                          : "text-[#2d2d2d]"
                      }`}
                    >
                      {item.task}
                    </span>
                  </div>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Symptoms Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#2d2d2d]">Track Symptoms</h3>
              <Calendar className="w-5 h-5 text-[#e8b4b8]" />
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Nausea",
                "Fatigue",
                "Headache",
                "Back pain",
                "Swelling",
                "Heartburn",
              ].map((symptom) => (
                <Badge
                  key={symptom}
                  variant="outline"
                  className="px-3 py-1.5 cursor-pointer hover:bg-[#e8b4b8]/20 hover:border-[#e8b4b8] transition-colors"
                >
                  {symptom}
                </Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
