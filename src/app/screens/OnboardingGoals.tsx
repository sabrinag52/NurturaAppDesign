import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Heart, Apple, Dumbbell, Brain } from "lucide-react";
import { motion } from "motion/react";

type Goal = "health" | "fitness" | "nutrition" | "mental";

export function OnboardingGoals() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedGoals, setSelectedGoals] = useState<Goal[]>([]);

  const toggleGoal = (goal: Goal) => {
    setSelectedGoals((prev) =>
      prev.includes(goal)
        ? prev.filter((g) => g !== goal)
        : [...prev, goal]
    );
  };

  const handleContinue = () => {
    if (selectedGoals.length > 0) {
      navigate("/home", {
        state: {
          ...location.state,
          goals: selectedGoals,
        },
      });
    }
  };

  const goals = [
    {
      id: "health" as const,
      icon: Heart,
      title: "Overall Health",
      description: "Track vitals and symptoms",
      color: "#e8b4b8",
    },
    {
      id: "nutrition" as const,
      icon: Apple,
      title: "Nutrition",
      description: "Healthy meal planning",
      color: "#f4c2b0",
    },
    {
      id: "fitness" as const,
      icon: Dumbbell,
      title: "Fitness",
      description: "Safe exercise routines",
      color: "#c8d5c1",
    },
    {
      id: "mental" as const,
      icon: Brain,
      title: "Mental Wellbeing",
      description: "Emotional support & mindfulness",
      color: "#e6d5e8",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col px-6 py-12 bg-[#fdfcfb]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="mb-3 text-3xl text-[#2d2d2d]">What are your goals?</h1>
        <p className="text-[#8a8a8a]">
          Select all that apply — we'll personalize your experience
        </p>
      </motion.div>

      <div className="flex-1 grid grid-cols-2 gap-4">
        {goals.map((goal, index) => {
          const Icon = goal.icon;
          const isSelected = selectedGoals.includes(goal.id);

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                onClick={() => toggleGoal(goal.id)}
                className={`p-5 cursor-pointer transition-all duration-200 h-full ${
                  isSelected
                    ? "ring-2 ring-[#e8b4b8] shadow-lg"
                    : "hover:shadow-md"
                }`}
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                      isSelected ? "scale-110" : ""
                    }`}
                    style={{
                      backgroundColor: isSelected
                        ? goal.color
                        : `${goal.color}20`,
                    }}
                  >
                    <Icon
                      className="w-8 h-8"
                      style={{
                        color: isSelected ? "white" : goal.color,
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="mb-1 text-sm text-[#2d2d2d]">{goal.title}</h3>
                    <p className="text-xs text-[#8a8a8a]">
                      {goal.description}
                    </p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isSelected
                        ? "border-[#e8b4b8] bg-[#e8b4b8]"
                        : "border-[#d0d0d0]"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white" />
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 space-y-3">
        <Button
          onClick={handleContinue}
          disabled={selectedGoals.length === 0}
          className="w-full h-14 rounded-full bg-[#e8b4b8] hover:bg-[#d9a4a8] text-[#2d2d2d] disabled:opacity-50"
        >
          Complete Setup
        </Button>
        <Button
          onClick={() => navigate("/onboarding/date-input")}
          variant="ghost"
          className="w-full text-[#8a8a8a]"
        >
          Back
        </Button>
      </div>
    </div>
  );
}
