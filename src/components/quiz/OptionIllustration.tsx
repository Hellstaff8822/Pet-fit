import {
  Activity,
  Banknote,
  BookOpen,
  Building2,
  CalendarClock,
  CheckCircle2,
  CircleDollarSign,
  CircleHelp,
  CircleX,
  Clock,
  Coins,
  Eye,
  Footprints,
  Gamepad2,
  Home,
  Hourglass,
  Leaf,
  MessageCircle,
  PencilLine,
  PiggyBank,
  Timer,
  UserRound,
  UsersRound,
  Wallet,
  Zap,
} from "lucide-react-native";
import { theme } from "@/constants/theme";

export type IllustrationType =
  | "apartment"
  | "house"
  | "timer"
  | "clock"
  | "hourglass"
  | "observe"
  | "chat"
  | "play"
  | "coins"
  | "wallet"
  | "banknote"
  | "money"
  | "savings"
  | "custom"
  | "home"
  | "calendar"
  | "checklist"
  | "guide"
  | "not_ready"
  | "calm"
  | "walk"
  | "activity"
  | "together"
  | "solo"
  | "default";

interface OptionIllustrationProps {
  type: IllustrationType;
  size?: number;
}

export const getIllustrationType = (
  questionId: string,
  optionValue: string,
): IllustrationType => {
  switch (questionId) {
    case "housing":
      return optionValue === "apartment" ? "apartment" : "house";

    case "daily_care":
      return optionValue === "under_30_minutes"
        ? "timer"
        : optionValue === "30_min_to_2_hours"
          ? "clock"
          : "hourglass";

    case "social_interaction":
      return optionValue === "low_interaction"
        ? "observe"
        : optionValue === "moderate_interaction"
          ? "chat"
          : "play";

    case "finance":
      return optionValue === "under_500"
        ? "coins"
        : optionValue === "500_to_1500"
          ? "wallet"
          : optionValue === "1500_to_3000"
            ? "banknote"
            : optionValue === "3000_to_5000"
              ? "money"
              : optionValue === "over_5000"
                ? "savings"
                : optionValue === "custom_amount"
                  ? "custom"
                  : "default";

    case "absence_care":
      return optionValue === "rarely_away"
        ? "home"
        : optionValue === "several_hours_daily"
          ? "clock"
          : "calendar";

    case "preparation":
      return optionValue === "ready_to_prepare"
        ? "checklist"
        : optionValue === "needs_guidance"
          ? "guide"
          : optionValue === "not_sure"
            ? "default"
            : "not_ready";

    case "activity":
      return optionValue === "low_activity"
        ? "calm"
        : optionValue === "moderate_activity"
          ? "walk"
          : "activity";

    case "companion":
      return optionValue === "ready"
        ? "together"
        : optionValue === "not_ready"
          ? "solo"
          : "default";

    default:
      return "default";
  }
};

const iconByType = {
  apartment: Building2,
  house: Home,
  timer: Timer,
  clock: Clock,
  hourglass: Hourglass,
  observe: Eye,
  chat: MessageCircle,
  play: Gamepad2,
  coins: Coins,
  wallet: Wallet,
  banknote: Banknote,
  money: CircleDollarSign,
  savings: PiggyBank,
  custom: PencilLine,
  home: Home,
  calendar: CalendarClock,
  checklist: CheckCircle2,
  guide: BookOpen,
  not_ready: CircleX,
  calm: Leaf,
  walk: Footprints,
  activity: Zap,
  together: UsersRound,
  solo: UserRound,
  default: CircleHelp,
} as const;

export default function OptionIllustration({
  type,
  size = 30,
}: OptionIllustrationProps) {
  const Icon = iconByType[type] ?? Activity;

  return (
    <Icon
      size={size}
      color={theme.colors.primaryDark}
      strokeWidth={1.9}
      aria-hidden
    />
  );
}
