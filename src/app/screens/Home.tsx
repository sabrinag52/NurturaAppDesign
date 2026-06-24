import { useState } from "react";
import { useNavigate } from "react-router";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import {
  Heart,
  Apple,
  Dumbbell,
  Brain,
  Baby,
  Droplet,
  Smile,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

export function Home() {
  const navigate = useNavigate();
  const [mood, setMood] = useState<string | null>(null);

  const moods = [
    { emoji: "😊", label: "Great", value: "great" },
    { emoji: "😌", label: "Good", value: "good" },
    { emoji: "😐", label: "Okay", value: "okay" },
    { emoji: "😔", label: "Down", value: "down" },
  ];

  const quickActions = [
    {
      icon: Apple,
      label: "Nutrition",
      color: "#f4c2b0",
      path: "/nutrition",
    },
    {
      icon: Dumbbell,
      label: "Exercise",
      color: "#c8d5c1",
      path: "/exercise",
    },
    {
      icon: Baby,
      label: "Baby Info",
      color: "#e8b4b8",
      path: "/pregnancy-tracker",
    },
    {
      icon: Brain,
      label: "Wellness",
      color: "#e6d5e8",
      path: "/mental-health",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdfcfb] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#e8b4b8] to-[#e8b4b8]/80 px-6 pt-12 pb-8 rounded-b-[2rem]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mb-2 text-3xl text-white">Hello, Sarah</h1>
          <p className="text-white/90 text-sm">
            How are you feeling today?
          </p>
        </motion.div>
      </div>

      <div className="px-6 -mt-4">
        {/* Pregnancy Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="mb-1 text-xl text-[#2d2d2d]">Week 24</h2>
                <p className="text-sm text-[#8a8a8a]">Second Trimester</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-[#e8b4b8]/20 flex items-center justify-center">
                <Heart className="w-6 h-6 text-[#e8b4b8]" />
              </div>
            </div>
            <Progress value={60} className="h-2 mb-3" />
            <p className="text-sm text-[#5d5d5d]">
              Your baby is the size of a papaya! 🍈
            </p>
          </Card>
        </motion.div>

        {/* Mood Check-in */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Smile className="w-5 h-5 text-[#e8b4b8]" />
              <h3 className="text-[#2d2d2d]">Daily Mood Check</h3>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {moods.map((moodItem) => (
                <button
                  key={moodItem.value}
                  onClick={() => setMood(moodItem.value)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                    mood === moodItem.value
                      ? "bg-[#e8b4b8]/20 ring-2 ring-[#e8b4b8]"
                      : "bg-[#f9f5f3] hover:bg-[#f5ebe8]"
                  }`}
                >
                  <span className="text-2xl">{moodItem.emoji}</span>
                  <span className="text-xs text-[#8a8a8a]">
                    {moodItem.label}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Daily Health Tip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 mb-6 bg-gradient-to-br from-[#e6d5e8]/30 to-[#f5ebe8]/30 border-[#e6d5e8]">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#e6d5e8] flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-[#2d2d2d]">Today's Tip</h3>
                <p className="text-sm text-[#5d5d5d] leading-relaxed">
                  Stay hydrated! Aim for 8-10 glasses of water daily. It helps
                  with digestion and reduces swelling.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="mb-4 text-[#2d2d2d]">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card
                  key={action.label}
                  onClick={() => navigate(action.path)}
                  className="p-5 cursor-pointer hover:shadow-md transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${action.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: action.color }} />
                  </div>
                  <p className="text-sm text-[#2d2d2d]">{action.label}</p>
                </Card>
              );
            })}
          </div>
        </motion.div>

        {/* Hydration Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Droplet className="w-5 h-5 text-[#4a9eff]" />
                <h3 className="text-[#2d2d2d]">Water Intake</h3>
              </div>
              <span className="text-sm text-[#8a8a8a]">6 / 8 glasses</span>
            </div>
            <Progress value={75} className="h-2" />
          </Card>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
