import { Image } from "expo-image";
import { useState } from "react";
import { Text, View } from "react-native";

import type { PlannerCard } from "@/lib/catalogue";
import { fonts, hairline, useThemeColors } from "@/lib/theme";

// The issuer's own card picture at its true 640:404 shape; a card without one shows its bank's name on plum.
export function CardFace({ card, width }: { card: PlannerCard; width: number }) {
  const c = useThemeColors();
  const [missing, setMissing] = useState(false);
  const height = Math.round((width * 404) / 640);
  const frame = { width, height, borderRadius: 8, borderWidth: hairline, borderColor: c.border, overflow: "hidden" as const };
  if (missing) {
    return (
      <View style={[frame, { backgroundColor: c.secondary, alignItems: "center", justifyContent: "center", paddingHorizontal: 4 }]}>
        <Text style={{ color: c.mutedForeground, fontSize: 13, fontFamily: fonts.semibold, textAlign: "center" }}>{card.bank}</Text>
      </View>
    );
  }
  return (
    <Image
      source={{ uri: card.imageUrl }}
      style={frame}
      contentFit="contain"
      transition={200}
      accessible={false}
      onError={() => setMissing(true)}
    />
  );
}
