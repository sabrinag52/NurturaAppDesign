import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Heart } from "lucide-react";
import { motion } from "motion/react";

export function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-gradient-to-b from-[#fdfcfb] to-[#f5ebe8]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-8 w-24 h-24 rounded-full bg-[#e8b4b8] flex items-center justify-center"
        >
          <Heart className="w-12 h-12 text-white fill-white" />
        </motion.div>

        <h1 className="mb-4 text-4xl text-[#2d2d2d]">Welcome to Nurtura</h1>
        
        <p className="mb-2 text-lg text-[#5d5d5d]">
          Your trusted companion through pregnancy and motherhood
        </p>
        
        <p className="mb-12 text-[#8a8a8a]">
          Personalized guidance, support, and care — all in one beautiful app designed just for you.
        </p>

        <Button
          onClick={() => navigate("/onboarding/user-type")}
          className="w-full h-14 rounded-full bg-[#e8b4b8] hover:bg-[#d9a4a8] text-[#2d2d2d] shadow-lg"
        >
          Get Started
        </Button>

        <p className="mt-6 text-sm text-[#8a8a8a]">
          Join thousands of mothers on their journey
        </p>
      </motion.div>
    </div>
  );
}
