import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Card } from "../components/ui/card";
import { motion } from "motion/react";

export function OnboardingDateInput() {
  const navigate = useNavigate();
  const location = useLocation();
  const userType = location.state?.userType || "pregnant";
  const [date, setDate] = useState<Date>();

  const getTitle = () => {
    switch (userType) {
      case "pregnant":
        return "When is your due date?";
      case "postpartum":
        return "When was your baby born?";
      case "trying":
        return "When did you start trying?";
      default:
        return "Select a date";
    }
  };

  const getDescription = () => {
    switch (userType) {
      case "pregnant":
        return "We'll use this to track your pregnancy progress";
      case "postpartum":
        return "We'll help guide your postpartum recovery";
      case "trying":
        return "We'll provide personalized conception support";
      default:
        return "";
    }
  };

  const handleContinue = () => {
    if (date) {
      navigate("/onboarding/goals", { state: { userType, date } });
    }
  };

  return (
    <div className="min-h-screen flex flex-col px-6 py-12 bg-[#fdfcfb]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="mb-3 text-3xl text-[#2d2d2d]">{getTitle()}</h1>
        <p className="text-[#8a8a8a]">{getDescription()}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex-1"
      >
        <Card className="p-6">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-xl"
            classNames={{
              months: "flex flex-col",
              month: "space-y-4",
              caption: "flex justify-center pt-1 relative items-center",
              caption_label: "text-sm",
              nav: "space-x-1 flex items-center",
              nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
              table: "w-full border-collapse space-y-1",
              head_row: "flex",
              head_cell: "text-[#8a8a8a] rounded-md w-9 text-xs",
              row: "flex w-full mt-2",
              cell: "h-9 w-9 text-center text-sm p-0 relative",
              day: "h-9 w-9 p-0 hover:bg-[#f5ebe8] rounded-lg transition-colors",
              day_selected: "bg-[#e8b4b8] text-white hover:bg-[#d9a4a8]",
              day_today: "bg-[#f5ebe8] text-[#2d2d2d]",
            }}
          />
        </Card>
      </motion.div>

      <div className="mt-8 space-y-3">
        <Button
          onClick={handleContinue}
          disabled={!date}
          className="w-full h-14 rounded-full bg-[#e8b4b8] hover:bg-[#d9a4a8] text-[#2d2d2d] disabled:opacity-50"
        >
          Continue
        </Button>
        <Button
          onClick={() => navigate("/onboarding/user-type")}
          variant="ghost"
          className="w-full text-[#8a8a8a]"
        >
          Back
        </Button>
      </div>
    </div>
  );
}
