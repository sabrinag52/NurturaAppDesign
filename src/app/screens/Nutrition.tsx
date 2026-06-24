import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Apple,
  Droplet,
  Coffee,
  AlertCircle,
  CheckCircle2,
  Utensils,
  Leaf,
} from "lucide-react";
import { motion } from "motion/react";

export function Nutrition() {
  const mealSuggestions = [
    {
      meal: "Breakfast",
      time: "8:00 AM",
      items: ["Greek yogurt with berries", "Whole grain toast", "Orange juice"],
      calories: 380,
      color: "#f4c2b0",
    },
    {
      meal: "Lunch",
      time: "1:00 PM",
      items: ["Grilled chicken salad", "Quinoa", "Avocado"],
      calories: 520,
      color: "#c8d5c1",
    },
    {
      meal: "Dinner",
      time: "7:00 PM",
      items: ["Baked salmon", "Steamed broccoli", "Brown rice"],
      calories: 580,
      color: "#e6d5e8",
    },
    {
      meal: "Snacks",
      time: "Throughout",
      items: ["Almonds", "Apple slices", "Hummus & carrots"],
      calories: 320,
      color: "#e8b4b8",
    },
  ];

  const safeFoods = [
    "Leafy greens",
    "Salmon (cooked)",
    "Sweet potatoes",
    "Eggs (cooked)",
    "Greek yogurt",
    "Berries",
    "Lean poultry",
    "Whole grains",
  ];

  const avoidFoods = [
    "Raw fish",
    "Soft cheeses",
    "Deli meats",
    "Raw eggs",
    "Alcohol",
    "High-mercury fish",
    "Unpasteurized dairy",
  ];

  return (
    <div className="min-h-screen bg-[#fdfcfb] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#f4c2b0] to-[#f4c2b0]/80 px-6 pt-12 pb-8 rounded-b-[2rem]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mb-2 text-3xl text-white">Nutrition</h1>
          <p className="text-white/90 text-sm">
            Eating well for you and baby
          </p>
        </motion.div>
      </div>

      <div className="px-6 -mt-4">
        {/* Daily Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-6 shadow-lg">
            <h3 className="mb-4 text-[#2d2d2d]">Today's Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#f4c2b0]/20 flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-[#f4c2b0]" />
                </div>
                <div>
                  <p className="text-xs text-[#8a8a8a]">Calories</p>
                  <p className="text-lg text-[#2d2d2d]">1,520</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#4a9eff]/20 flex items-center justify-center">
                  <Droplet className="w-5 h-5 text-[#4a9eff]" />
                </div>
                <div>
                  <p className="text-xs text-[#8a8a8a]">Water</p>
                  <p className="text-lg text-[#2d2d2d]">6 glasses</p>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#5d5d5d]">Daily Goal: 2,000 cal</span>
                <span className="text-[#5d5d5d]">76%</span>
              </div>
              <Progress value={76} className="h-2" />
            </div>
          </Card>
        </motion.div>

        {/* Hydration Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Droplet className="w-5 h-5 text-[#4a9eff]" />
                <h3 className="text-[#2d2d2d]">Hydration Tracker</h3>
              </div>
              <span className="text-sm text-[#8a8a8a]">6 / 8 glasses</span>
            </div>
            <div className="flex gap-2">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-8 rounded-lg ${
                    i < 6 ? "bg-[#4a9eff]" : "bg-[#f0f0f0]"
                  }`}
                />
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Tabs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Tabs defaultValue="meals" className="mb-6">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-[#f5ebe8]">
              <TabsTrigger
                value="meals"
                className="data-[state=active]:bg-white"
              >
                Meal Plan
              </TabsTrigger>
              <TabsTrigger
                value="foods"
                className="data-[state=active]:bg-white"
              >
                Food Guide
              </TabsTrigger>
            </TabsList>

            <TabsContent value="meals" className="space-y-4">
              {mealSuggestions.map((meal, index) => (
                <Card key={meal.meal} className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${meal.color}30` }}
                      >
                        <Utensils
                          className="w-5 h-5"
                          style={{ color: meal.color }}
                        />
                      </div>
                      <div>
                        <h3 className="text-[#2d2d2d]">{meal.meal}</h3>
                        <p className="text-sm text-[#8a8a8a]">{meal.time}</p>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-[#f5ebe8] text-[#5d5d5d]"
                    >
                      {meal.calories} cal
                    </Badge>
                  </div>
                  <ul className="space-y-2">
                    {meal.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-[#5d5d5d]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#c8d5c1]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="foods" className="space-y-4">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#c8d5c1]/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[#c8d5c1]" />
                  </div>
                  <div>
                    <h3 className="text-[#2d2d2d]">Safe to Eat</h3>
                    <p className="text-sm text-[#8a8a8a]">
                      Recommended during pregnancy
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {safeFoods.map((food) => (
                    <Badge
                      key={food}
                      className="bg-[#c8d5c1]/20 text-[#5d5d5d] border-[#c8d5c1]/30"
                    >
                      {food}
                    </Badge>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#f4c2b0]/20 flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-[#f4c2b0]" />
                  </div>
                  <div>
                    <h3 className="text-[#2d2d2d]">Foods to Avoid</h3>
                    <p className="text-sm text-[#8a8a8a]">
                      Not safe during pregnancy
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {avoidFoods.map((food) => (
                    <Badge
                      key={food}
                      className="bg-[#f4c2b0]/20 text-[#5d5d5d] border-[#f4c2b0]/30"
                    >
                      {food}
                    </Badge>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
