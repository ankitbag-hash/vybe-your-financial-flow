import { Stack } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useMemo, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardFace } from "@/components/CardFace";
import { CardListFailed, CardRowsSkeleton } from "@/components/CatalogueStates";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { feeLine, useCatalogue } from "@/lib/catalogue";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { space, useThemeColors } from "@/lib/theme";
import { addCard, removeCard, useHeldCards } from "@/lib/wallet";

export default function AddCardScreen() {
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const held = useHeldCards();
  const catalogue = useCatalogue();
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return catalogue.cards;
    return catalogue.cards.filter((card) => {
      const text = `${card.name} ${card.shortName} ${card.bank}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [catalogue.cards, query]);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <Stack.Screen
        options={{
          title: "Add a card",
          headerShown: true,
          headerShadowVisible: false,
          headerBackTitle: "My cards",
          headerStyle: Platform.OS === "web" ? { backgroundColor: c.background } : undefined,
          contentStyle: { backgroundColor: c.background },
        }}
      />
      {catalogue.status === "loading" ? (
        <CardRowsSkeleton />
      ) : catalogue.status === "failed" ? (
        <CardListFailed onRetry={catalogue.retry} />
      ) : (
        <FlatList
          data={shown}
          keyExtractor={(card) => card.id}
          keyboardShouldPersistTaps="handled"
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={{ ...readable, paddingHorizontal: space.margin, paddingBottom: insets.bottom + space.group }}
          ListHeaderComponent={
            <View className="pb-item pt-stack">
              <Input
                value={query}
                onChangeText={setQuery}
                placeholder="Search by card or bank"
                accessibilityLabel="Search by card or bank"
                autoCorrect={false}
                autoCapitalize="none"
                returnKeyType="search"
                clearButtonMode="while-editing"
              />
            </View>
          }
          ItemSeparatorComponent={Separator}
          ListEmptyComponent={
            <Text className="pt-group text-[17px] leading-[22px] text-muted-foreground">No card matches “{query.trim()}”.</Text>
          }
          renderItem={({ item }) => {
            const on = held.includes(item.id);
            return (
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: on }}
                accessibilityLabel={`${item.name}, ${feeLine(item)}`}
                onPress={() => {
                  tick();
                  if (on) removeCard(item.id);
                  else addCard(item.id);
                }}
                className="min-h-[76px] flex-row items-center gap-item py-stack active:opacity-70"
              >
                <CardFace card={item} width={96} />
                <View className="flex-1">
                  <Text className="text-[17px] font-semibold leading-[22px]">{item.name}</Text>
                  <Text className="text-[15px] leading-[20px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                    {feeLine(item)}
                  </Text>
                </View>
                <View className="min-h-[44px] min-w-[44px] items-center justify-center">
                  <SymbolView
                    {...symbolProps(on ? "checkmark.circle.fill" : "plus.circle")}
                    size={26}
                    tintColor={on ? c.primary : c.mutedForeground}
                  />
                </View>
              </Pressable>
            );
          }}
        />
      )}
    </KeyboardAvoidingView>
  );
}

function Separator() {
  return <View className="ml-[108px] h-hairline bg-border" />;
}
