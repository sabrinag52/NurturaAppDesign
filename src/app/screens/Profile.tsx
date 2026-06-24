import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/ui/card";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import {
  User,
  Calendar,
  Bell,
  Heart,
  Shield,
  HelpCircle,
  ChevronRight,
  Phone,
  LogOut,
} from "lucide-react";
import { motion } from "motion/react";

export function Profile() {
  const profileItems = [
    {
      icon: User,
      label: "Personal Information",
      value: "Sarah Johnson",
      color: "#e8b4b8",
    },
    {
      icon: Calendar,
      label: "Due Date",
      value: "August 15, 2026",
      color: "#f4c2b0",
    },
    {
      icon: Heart,
      label: "Health Preferences",
      value: "View & Edit",
      color: "#e6d5e8",
    },
    {
      icon: Phone,
      label: "Emergency Contacts",
      value: "2 contacts",
      color: "#c8d5c1",
    },
  ];

  const settingsItems = [
    { label: "Daily Reminders", hasSwitch: true, enabled: true },
    { label: "Meal Notifications", hasSwitch: true, enabled: true },
    { label: "Exercise Reminders", hasSwitch: true, enabled: false },
    { label: "Mood Check-ins", hasSwitch: true, enabled: true },
  ];

  return (
    <div className="min-h-screen bg-[#fdfcfb] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#e8b4b8] to-[#e8b4b8]/80 px-6 pt-12 pb-16 rounded-b-[2rem]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mb-6 text-3xl text-white">Profile</h1>
        </motion.div>
      </div>

      <div className="px-6 -mt-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-6 shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-gradient-to-br from-[#e8b4b8] to-[#f4c2b0] text-white text-2xl">
                  SJ
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="mb-1 text-xl text-[#2d2d2d]">Sarah Johnson</h2>
                <p className="text-sm text-[#8a8a8a] mb-2">Week 24 • 2nd Trimester</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-full border-[#e8b4b8] text-[#e8b4b8] hover:bg-[#e8b4b8]/10"
                >
                  Edit Profile
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {profileItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f9f5f3] cursor-pointer transition-all"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#8a8a8a]">{item.label}</p>
                      <p className="text-[#2d2d2d]">{item.value}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#d0d0d0]" />
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Notifications Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#4a9eff]/20 flex items-center justify-center">
                <Bell className="w-5 h-5 text-[#4a9eff]" />
              </div>
              <h3 className="text-[#2d2d2d]">Notifications</h3>
            </div>
            <div className="space-y-4">
              {settingsItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2"
                >
                  <span className="text-sm text-[#5d5d5d]">{item.label}</span>
                  <Switch defaultChecked={item.enabled} />
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* App Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 mb-6">
            <h3 className="mb-4 text-[#2d2d2d]">App Settings</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f9f5f3] cursor-pointer transition-all">
                <div className="w-10 h-10 rounded-full bg-[#c8d5c1]/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#c8d5c1]" />
                </div>
                <div className="flex-1">
                  <p className="text-[#2d2d2d]">Privacy & Security</p>
                  <p className="text-sm text-[#8a8a8a]">Manage your data</p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#d0d0d0]" />
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f9f5f3] cursor-pointer transition-all">
                <div className="w-10 h-10 rounded-full bg-[#e6d5e8]/20 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-[#e6d5e8]" />
                </div>
                <div className="flex-1">
                  <p className="text-[#2d2d2d]">Help & Support</p>
                  <p className="text-sm text-[#8a8a8a]">FAQs and contact us</p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#d0d0d0]" />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 mb-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#e8b4b8] to-[#f4c2b0] flex items-center justify-center mx-auto mb-3">
                <Heart className="w-8 h-8 text-white fill-white" />
              </div>
              <h3 className="text-[#2d2d2d]">Nurtura</h3>
              <p className="text-sm text-[#8a8a8a]">Version 1.0.0</p>
              <div className="pt-3 space-y-2">
                <Button
                  variant="ghost"
                  className="w-full text-[#8a8a8a] hover:text-[#5d5d5d]"
                >
                  Terms of Service
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-[#8a8a8a] hover:text-[#5d5d5d]"
                >
                  Privacy Policy
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            variant="outline"
            className="w-full h-12 rounded-full border-[#f4c2b0] text-[#f4c2b0] hover:bg-[#f4c2b0]/10"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Log Out
          </Button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
