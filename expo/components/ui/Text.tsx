import { Text as RNText, type TextProps as RNTextProps } from "react-native";

import { fontFor } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface TextProps extends RNTextProps {
  variant?: "default" | "title" | "subtitle" | "caption";
}

const variantStyles = {
  default: "text-base text-foreground",
  title: "text-2xl font-bold text-foreground",
  subtitle: "text-lg font-semibold text-foreground",
  caption: "text-sm text-muted-foreground",
};

// The weight comes from the font family, so the class's own weight is reset: a doubled bold smears on a phone.
export function Text({ variant = "default", className, style, ...props }: TextProps) {
  const classes = cn(variantStyles[variant], className);
  return <RNText className={classes} style={[style, { fontFamily: fontFor(classes), fontWeight: "normal" }]} {...props} />;
}
