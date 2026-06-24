import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Baby, Heart, Sparkles } from "lucide-react";
import { motion } from "motion/react";

type UserType = "pregnant" | "postpartum" | "trying" | null;

export function OnboardingUserType() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<UserType>(null);

  const handleContinue = () => {
    if (selected) {
      navigate("/onboarding/date-input", { state: { userType: selected } });
    }
  };

  const options = [
    {
      id: "pregnant" as const,
      icon: Heart,
      title: "I'm Pregnant",
      description: "Track your pregnancy journey week by week",
      gradient: "from-[#e8b4b8] to-[#f4c2b0]",
    },
    {
      id: "postpartum" as const,
      icon: Baby,
      title: "New Mother",
      description: "Postpartum recovery and baby care support",
      gradient: "from-[#e6d5e8] to-[#e8b4b8]",
    },
    {
      id: "trying" as const,
      icon: Sparkles,
      title: "Trying to Conceive",
      description: "Prepare your body and mind for pregnancy",
      gradient: "from-[#c8d5c1] to-[#f4c2b0]",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col px-6 py-12 bg-[#fdfcfb]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="mb-3 text-3xl text-[#2d2d2d]">Tell us about yourself</h1>
        <p className="text-[#8a8a8a]">
          Help us personalize your experience
        </p>
      </motion.div>

      <div className="flex-1 space-y-4">
        {options.map((option, index) => {
          const Icon = option.icon;
          const isSelected = selected === option.id;

          return (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                onClick={() => setSelected(option.id)}
                className={`p-6 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? "ring-2 ring-[#e8b4b8] shadow-lg scale-[1.02]"
                    : "hover:shadow-md"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${option.gradient} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1 text-[#2d2d2d]">{option.title}</h3>
                    <p className="text-sm text-[#8a8a8a]">
                      {option.description}
                    </p>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      isSelected
                        ? "border-[#e8b4b8] bg-[#e8b4b8]"
                        : "border-[#d0d0d0]"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-3 h-3 rounded-full bg-white" />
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
          disabled={!selected}
          className="w-full h-14 rounded-full bg-[#e8b4b8] hover:bg-[#d9a4a8] text-[#2d2d2d] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </Button>
        <Button
          onClick={() => navigate("/")}
          variant="ghost"
          className="w-full text-[#8a8a8a]"
        >
          Back
        </Button>
      </div>
    </div>
  );
}
