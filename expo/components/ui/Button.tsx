import { LinearGradient } from "expo-linear-gradient";
import { Pressable, type PressableProps, StyleSheet } from "react-native";

import { useBrand } from "@/lib/theme";
import { cn } from "@/lib/utils";

import { Text } from "./Text";

interface ButtonProps extends PressableProps {
  // Use tinted for secondary actions, not outline.
  variant?: "default" | "tinted" | "ghost";
  children: string;
}

const baseStyles = "min-h-[44px] items-center justify-center overflow-hidden rounded-control px-4 py-3";

// default is the website's coral call; tinted is its white secondary button.
const variantStyles = {
  default: "bg-cta active:opacity-90",
  tinted: "border-hairline border-foreground/20 bg-card active:bg-secondary",
  ghost: "active:bg-secondary",
};

const textVariantStyles = {
  default: "text-[17px] font-semibold text-cta-foreground",
  tinted: "text-[17px] font-semibold text-foreground",
  ghost: "text-primary",
};

export function Button({ variant = "default", children, className, disabled, ...props }: ButtonProps) {
  const b = useBrand();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      className={cn(baseStyles, variantStyles[variant], disabled && "opacity-60", className)}
      {...props}
    >
      {variant === "default" ? <LinearGradient colors={b.cta} locations={[0, 0.34, 0.58, 1]} style={StyleSheet.absoluteFill} /> : null}
      <Text className={textVariantStyles[variant]}>{children}</Text>
    </Pressable>
  );
}
