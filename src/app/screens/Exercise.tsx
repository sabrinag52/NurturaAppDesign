import { useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import {
  Dumbbell,
  Play,
  Clock,
  Flame,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { motion } from "motion/react";

export function Exercise() {
  const [activeWorkout, setActiveWorkout] = useState<number | null>(null);

  const workouts = [
    {
      id: 1,
      title: "Prenatal Yoga",
      duration: "20 min",
      calories: 80,
      level: "Beginner",
      trimester: "All",
      color: "#e6d5e8",
      benefits: ["Flexibility", "Relaxation", "Back pain relief"],
    },
    {
      id: 2,
      title: "Walking Routine",
      duration: "30 min",
      calories: 120,
      level: "Beginner",
      trimester: "All",
      color: "#c8d5c1",
      benefits: ["Cardio", "Energy boost", "Low impact"],
    },
    {
      id: 3,
      title: "Pelvic Floor Exercises",
      duration: "15 min",
      calories: 40,
      level: "All Levels",
      trimester: "All",
      color: "#e8b4b8",
      benefits: ["Core strength", "Birth prep", "Recovery"],
    },
    {
      id: 4,
      title: "Gentle Stretching",
      duration: "25 min",
      calories: 60,
      level: "Beginner",
      trimester: "All",
      color: "#f4c2b0",
      benefits: ["Flexibility", "Reduce tension", "Circulation"],
    },
  ];

  const dosAndDonts = {
    dos: [
      "Stay hydrated during exercise",
      "Wear comfortable, breathable clothing",
      "Listen to your body and rest when needed",
      "Warm up before and cool down after",
      "Maintain moderate intensity",
    ],
    donts: [
      "Don't exercise to exhaustion",
      "Avoid contact sports",
      "Don't lie flat on your back (after 1st trimester)",
      "Avoid exercises with fall risk",
      "Don't hold your breath while exercising",
    ],
  };

  return (
    <div className="min-h-screen bg-[#fdfcfb] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#c8d5c1] to-[#c8d5c1]/80 px-6 pt-12 pb-8 rounded-b-[2rem]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mb-2 text-3xl text-white">Exercise</h1>
          <p className="text-white/90 text-sm">
            Safe workouts for a healthy pregnancy
          </p>
        </motion.div>
      </div>

      <div className="px-6 -mt-4">
        {/* Weekly Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-6 shadow-lg">
            <h3 className="mb-4 text-[#2d2d2d]">This Week's Activity</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#c8d5c1]/20 flex items-center justify-center mx-auto mb-2">
                  <Dumbbell className="w-6 h-6 text-[#c8d5c1]" />
                </div>
                <p className="text-xs text-[#8a8a8a]">Workouts</p>
                <p className="text-lg text-[#2d2d2d]">4</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#e6d5e8]/20 flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-6 h-6 text-[#e6d5e8]" />
                </div>
                <p className="text-xs text-[#8a8a8a]">Minutes</p>
                <p className="text-lg text-[#2d2d2d]">90</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#f4c2b0]/20 flex items-center justify-center mx-auto mb-2">
                  <Flame className="w-6 h-6 text-[#f4c2b0]" />
                </div>
                <p className="text-xs text-[#8a8a8a]">Calories</p>
                <p className="text-lg text-[#2d2d2d]">300</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#5d5d5d]">Weekly Goal: 150 min</span>
                <span className="text-[#5d5d5d]">60%</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
          </Card>
        </motion.div>

        {/* Recommended Workouts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="mb-4 text-[#2d2d2d]">Recommended Workouts</h3>
          <div className="space-y-4 mb-6">
            {workouts.map((workout, index) => (
              <Card
                key={workout.id}
                className="p-5 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${workout.color}30` }}
                    >
                      <Dumbbell
                        className="w-6 h-6"
                        style={{ color: workout.color }}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-[#2d2d2d]">{workout.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge
                          variant="secondary"
                          className="bg-[#f5ebe8] text-[#5d5d5d] text-xs"
                        >
                          <Clock className="w-3 h-3 mr-1" />
                          {workout.duration}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="bg-[#f5ebe8] text-[#5d5d5d] text-xs"
                        >
                          <Flame className="w-3 h-3 mr-1" />
                          {workout.calories} cal
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {workout.benefits.map((benefit) => (
                          <span
                            key={benefit}
                            className="text-xs text-[#8a8a8a]"
                          >
                            • {benefit}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <Button
                  onClick={() => setActiveWorkout(workout.id)}
                  className="w-full rounded-full bg-[#c8d5c1] hover:bg-[#b8c5b1] text-[#2d2d2d]"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Workout
                </Button>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Do's and Don'ts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="mb-4 text-[#2d2d2d]">Exercise Guidelines</h3>
          <div className="space-y-4 mb-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#c8d5c1]/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#c8d5c1]" />
                </div>
                <h3 className="text-[#2d2d2d]">Do's</h3>
              </div>
              <ul className="space-y-3">
                {dosAndDonts.dos.map((item, index) => (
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

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#f4c2b0]/20 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-[#f4c2b0]" />
                </div>
                <h3 className="text-[#2d2d2d]">Don'ts</h3>
              </div>
              <ul className="space-y-3">
                {dosAndDonts.donts.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm text-[#5d5d5d]"
                  >
                    <AlertCircle className="w-4 h-4 text-[#f4c2b0] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
