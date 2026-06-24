import { useNavigate, useLocation } from "react-router";
import { Home, Heart, Apple, Dumbbell, User } from "lucide-react";

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/home", icon: Home, label: "Home" },
    { path: "/pregnancy-tracker", icon: Heart, label: "Tracker" },
    { path: "/nutrition", icon: Apple, label: "Nutrition" },
    { path: "/exercise", icon: Dumbbell, label: "Exercise" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#f0f0f0] px-2 pb-safe">
      <div className="flex items-center justify-around h-20 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-1 flex-1 py-2 transition-all"
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                  isActive
                    ? "bg-[#e8b4b8]"
                    : "bg-transparent hover:bg-[#f5ebe8]"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? "text-white" : "text-[#8a8a8a]"
                  }`}
                />
              </div>
              <span
                className={`text-xs ${
                  isActive ? "text-[#e8b4b8]" : "text-[#8a8a8a]"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
