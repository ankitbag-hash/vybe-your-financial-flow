import { View, type ViewProps } from "react-native";

import { useBrand } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** The website's white panel: one step off the ground, a fine edge and a soft lift. */
export function Panel({ className, style, ...props }: ViewProps) {
  const b = useBrand();
  return <View className={cn("rounded-[20px] border-hairline border-border bg-card p-inset", className)} style={[{ boxShadow: b.lift }, style]} {...props} />;
}
