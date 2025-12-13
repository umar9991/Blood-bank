import { cn } from "@/lib/utils";
import type { BloodGroup } from "@shared/schema";

interface BloodGroupIconProps {
  bloodGroup: BloodGroup;
  size?: "sm" | "md" | "lg" | "xl";
  selected?: boolean;
  onClick?: () => void;
  showCount?: boolean;
  count?: number;
  className?: string;
}

const bloodGroupColors: Record<BloodGroup, { bg: string; border: string }> = {
  "A+": { bg: "bg-red-600", border: "border-red-700" },
  "A-": { bg: "bg-red-500", border: "border-red-600" },
  "B+": { bg: "bg-rose-600", border: "border-rose-700" },
  "B-": { bg: "bg-rose-500", border: "border-rose-600" },
  "AB+": { bg: "bg-pink-600", border: "border-pink-700" },
  "AB-": { bg: "bg-pink-500", border: "border-pink-600" },
  "O+": { bg: "bg-red-700", border: "border-red-800" },
  "O-": { bg: "bg-red-800", border: "border-red-900" },
};

const sizeClasses = {
  sm: "w-10 h-10 text-xs",
  md: "w-14 h-14 text-sm",
  lg: "w-20 h-20 text-lg",
  xl: "w-28 h-28 text-2xl",
};

export function BloodGroupIcon({
  bloodGroup,
  size = "md",
  selected = false,
  onClick,
  showCount = false,
  count,
  className,
}: BloodGroupIconProps) {
  const colors = bloodGroupColors[bloodGroup];

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full shadow-lg transition-all duration-200",
          colors.bg,
          colors.border,
          "border-2",
          sizeClasses[size],
          onClick && "hover:scale-105 active:scale-95",
          selected && "ring-4 ring-blue-500 ring-offset-2 ring-offset-background"
        )}
        data-testid={`icon-blood-group-${bloodGroup.replace("+", "pos").replace("-", "neg")}`}
      >
        <span className="font-heading font-bold text-white drop-shadow-sm">
          {bloodGroup}
        </span>
        <div
          className={cn(
            "absolute inset-0 rounded-full opacity-30",
            "bg-gradient-to-br from-white/40 to-transparent"
          )}
        />
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-muted-foreground font-medium" data-testid={`text-donor-count-${bloodGroup.replace("+", "pos").replace("-", "neg")}`}>
          {count} {count === 1 ? "donor" : "donors"}
        </span>
      )}
    </div>
  );
}

export function BloodGroupGrid({
  selectedGroups = [],
  onToggle,
  stats,
  size = "lg",
}: {
  selectedGroups?: BloodGroup[];
  onToggle?: (group: BloodGroup) => void;
  stats?: Record<BloodGroup, number>;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const bloodGroups: BloodGroup[] = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <div className="grid grid-cols-4 gap-4 md:gap-6" data-testid="grid-blood-groups">
      {bloodGroups.map((group) => (
        <BloodGroupIcon
          key={group}
          bloodGroup={group}
          size={size}
          selected={selectedGroups.includes(group)}
          onClick={onToggle ? () => onToggle(group) : undefined}
          showCount={!!stats}
          count={stats?.[group]}
        />
      ))}
    </div>
  );
}
