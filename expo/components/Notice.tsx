import { View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";

/** What is missing or went wrong on a screen, with one way forward. */
export function Notice({ title, text, action, onPress }: { title: string; text: string; action?: string; onPress?: () => void }) {
  return (
    <View className="gap-item pt-stack">
      <Text className="text-[22px] font-bold leading-[28px] tracking-tight">{title}</Text>
      <Text className="text-[17px] leading-[22px] text-muted-foreground">{text}</Text>
      {action && onPress ? (
        <Button onPress={onPress} className="mt-stack min-h-[52px]">
          {action}
        </Button>
      ) : null}
    </View>
  );
}

export function RowsSkeleton({ label }: { label: string }) {
  return (
    <View className="gap-item" accessibilityLabel={label}>
      {[0, 1, 2, 3].map((i) => (
        <View key={i} className="flex-row items-center gap-item rounded-[20px] bg-card p-item">
          <View className="h-[46px] w-[72px] rounded-[8px] bg-muted" />
          <View className="flex-1 gap-stack">
            <View className="h-[16px] w-3/4 rounded-[4px] bg-muted" />
            <View className="h-[12px] w-1/2 rounded-[4px] bg-muted" />
          </View>
        </View>
      ))}
    </View>
  );
}
