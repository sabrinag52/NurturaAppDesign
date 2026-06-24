import { createBrowserRouter } from "react-router";
import { Welcome } from "./screens/Welcome";
import { OnboardingUserType } from "./screens/OnboardingUserType";
import { OnboardingDateInput } from "./screens/OnboardingDateInput";
import { OnboardingGoals } from "./screens/OnboardingGoals";
import { Home } from "./screens/Home";
import { PregnancyTracker } from "./screens/PregnancyTracker";
import { Nutrition } from "./screens/Nutrition";
import { Exercise } from "./screens/Exercise";
import { MentalHealth } from "./screens/MentalHealth";
import { Profile } from "./screens/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Welcome,
  },
  {
    path: "/onboarding/user-type",
    Component: OnboardingUserType,
  },
  {
    path: "/onboarding/date-input",
    Component: OnboardingDateInput,
  },
  {
    path: "/onboarding/goals",
    Component: OnboardingGoals,
  },
  {
    path: "/home",
    Component: Home,
  },
  {
    path: "/pregnancy-tracker",
    Component: PregnancyTracker,
  },
  {
    path: "/nutrition",
    Component: Nutrition,
  },
  {
    path: "/exercise",
    Component: Exercise,
  },
  {
    path: "/mental-health",
    Component: MentalHealth,
  },
  {
    path: "/profile",
    Component: Profile,
  },
]);
