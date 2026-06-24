import { useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  Brain,
  Heart,
  Wind,
  Sparkles,
  Play,
  MessageCircle,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";

export function MentalHealth() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const moodHistory = [
    { day: "Mon", mood: 4 },
    { day: "Tue", mood: 5 },
    { day: "Wed", mood: 3 },
    { day: "Thu", mood: 4 },
    { day: "Fri", mood: 5 },
    { day: "Sat", mood: 4 },
    { day: "Today", mood: selectedMood || 0 },
  ];

  const exercises = [
    {
      id: 1,
      title: "Deep Breathing",
      duration: "5 min",
      icon: Wind,
      color: "#4a9eff",
      description: "Calm your mind with guided breathing",
    },
    {
      id: 2,
      title: "Guided Meditation",
      duration: "10 min",
      icon: Brain,
      color: "#e6d5e8",
      description: "Peaceful meditation for expectant mothers",
    },
    {
      id: 3,
      title: "Body Scan",
      duration: "15 min",
      icon: Heart,
      color: "#e8b4b8",
      description: "Connect with your body and baby",
    },
    {
      id: 4,
      title: "Affirmations",
      duration: "3 min",
      icon: Sparkles,
      color: "#f4c2b0",
      description: "Positive thoughts for a positive journey",
    },
  ];

  const affirmations = [
    "My body is strong and capable",
    "I trust my body to care for my baby",
    "I am calm, confident, and peaceful",
    "Each day I grow closer to meeting my baby",
    "I deserve rest and self-care",
  ];

  const moods = [
    { value: 5, emoji: "😊", label: "Great" },
    { value: 4, emoji: "🙂", label: "Good" },
    { value: 3, emoji: "😐", label: "Okay" },
    { value: 2, emoji: "😔", label: "Low" },
    { value: 1, emoji: "😢", label: "Hard" },
  ];

  return (
    <div className="min-h-screen bg-[#fdfcfb] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#e6d5e8] to-[#e6d5e8]/80 px-6 pt-12 pb-8 rounded-b-[2rem]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mb-2 text-3xl text-white">Mental Wellbeing</h1>
          <p className="text-white/90 text-sm">
            Support for your emotional journey
          </p>
        </motion.div>
      </div>

      <div className="px-6 -mt-4">
        {/* Mood Check-in */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-6 shadow-lg">
            <h3 className="mb-4 text-[#2d2d2d]">How are you feeling today?</h3>
            <div className="flex justify-between gap-2 mb-6">
              {moods.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all flex-1 ${
                    selectedMood === mood.value
                      ? "bg-[#e6d5e8]/30 ring-2 ring-[#e6d5e8]"
                      : "bg-[#f9f5f3] hover:bg-[#f5ebe8]"
                  }`}
                >
                  <span className="text-2xl">{mood.emoji}</span>
                  <span className="text-xs text-[#8a8a8a]">{mood.label}</span>
                </button>
              ))}
            </div>

            {/* Mood Trend */}
            <div className="pt-4 border-t border-[#f0f0f0]">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm text-[#5d5d5d]">7-Day Mood Trend</h4>
                <TrendingUp className="w-4 h-4 text-[#c8d5c1]" />
              </div>
              <div className="flex items-end justify-between gap-1 h-24">
                {moodHistory.map((item, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-lg bg-[#e6d5e8] transition-all"
                      style={{
                        height: `${item.mood * 20}%`,
                        minHeight: item.mood > 0 ? "8px" : "0",
                      }}
                    />
                    <span className="text-xs text-[#8a8a8a]">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Relaxation Exercises */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="mb-4 text-[#2d2d2d]">Relaxation Exercises</h3>
          <div className="space-y-3 mb-6">
            {exercises.map((exercise) => {
              const Icon = exercise.icon;
              return (
                <Card
                  key={exercise.id}
                  className="p-5 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${exercise.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: exercise.color }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-[#2d2d2d]">{exercise.title}</h3>
                      <p className="text-sm text-[#8a8a8a]">
                        {exercise.description}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-[#f5ebe8] text-[#5d5d5d]"
                    >
                      {exercise.duration}
                    </Badge>
                  </div>
                  <Button
                    className="w-full rounded-full"
                    style={{
                      backgroundColor: exercise.color,
                      color: "white",
                    }}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Session
                  </Button>
                </Card>
              );
            })}
          </div>
        </motion.div>

        {/* Daily Affirmation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 mb-6 bg-gradient-to-br from-[#e6d5e8]/20 to-[#e8b4b8]/20 border-[#e6d5e8]">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#e6d5e8] to-[#e8b4b8] flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="mb-3 text-[#2d2d2d]">Today's Affirmation</h3>
                <p className="text-lg text-[#5d5d5d] leading-relaxed mb-4 italic">
                  "{affirmations[new Date().getDate() % affirmations.length]}"
                </p>
                <Button
                  variant="ghost"
                  className="text-[#e6d5e8] hover:text-[#d6c5d8] hover:bg-[#e6d5e8]/10"
                >
                  View All Affirmations
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Support Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="mb-4 text-[#2d2d2d]">Support & Resources</h3>
          <div className="space-y-3 mb-6">
            <Card className="p-5 cursor-pointer hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#f4c2b0]/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-[#f4c2b0]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#2d2d2d]">Community Support</h3>
                  <p className="text-sm text-[#8a8a8a]">
                    Connect with other mothers
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-5 cursor-pointer hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#c8d5c1]/20 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-[#c8d5c1]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#2d2d2d]">Schedule Check-in</h3>
                  <p className="text-sm text-[#8a8a8a]">
                    Talk to a wellness counselor
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
