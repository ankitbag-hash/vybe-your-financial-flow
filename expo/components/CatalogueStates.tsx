import { View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";

export function CardRowsSkeleton() {
  return (
    <View className="gap-item px-margin pt-inset" accessibilityLabel="Loading the card list">
      {[0, 1, 2, 3].map((i) => (
        <View key={i} className="flex-row items-center gap-item">
          <View className="h-[61px] w-[96px] rounded-[8px] bg-muted" />
          <View className="flex-1 gap-stack">
            <View className="h-[16px] w-3/4 rounded-[4px] bg-muted" />
            <View className="h-[12px] w-1/2 rounded-[4px] bg-muted" />
          </View>
        </View>
      ))}
    </View>
  );
}

export function CardListFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <View className="gap-item px-margin pt-group">
      <Text className="text-[17px] leading-[22px]">The card list could not be loaded. Check your connection and try again.</Text>
      <Button onPress={onRetry} className="self-start">
        Try again
      </Button>
    </View>
  );
}
