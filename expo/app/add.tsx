import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useMemo, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Pressable, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardFace } from "@/components/CardFace";
import { CardListFailed, CardRowsSkeleton } from "@/components/CatalogueStates";
import { PlumHero } from "@/components/PlumHero";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { feeLine, useCatalogue } from "@/lib/catalogue";
import { tick } from "@/lib/haptics";
import { READABLE_WIDTH, readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { space, useThemeColors } from "@/lib/theme";
import { addCard, removeCard, useHeldCards } from "@/lib/wallet";

const COLUMNS = 3;

export default function AddCardScreen() {
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const held = useHeldCards();
  const catalogue = useCatalogue();
  const [query, setQuery] = useState("");
  const tile = Math.floor((Math.min(width, READABLE_WIDTH) - space.margin * 2 - space.item * (COLUMNS - 1)) / COLUMNS);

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
      <View className="flex-1 bg-background">
        <PlumHero back title="Which cards do you have?" subtitle="Tap the cards you hold.">
          <Input
            value={query}
            onChangeText={setQuery}
            placeholder="Find a card or bank"
            accessibilityLabel="Find a card or bank"
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            clearButtonMode="while-editing"
            className="mt-inset min-h-[52px] rounded-[16px] bg-card"
          />
        </PlumHero>
        {catalogue.status === "loading" ? (
          <CardRowsSkeleton />
        ) : catalogue.status === "failed" ? (
          <CardListFailed onRetry={catalogue.retry} />
        ) : (
          <FlatList
            data={shown}
            numColumns={COLUMNS}
            keyExtractor={(card) => card.id}
            keyboardShouldPersistTaps="handled"
            columnWrapperStyle={{ gap: space.item }}
            contentContainerStyle={{ ...readable, padding: space.margin, paddingBottom: space.group, gap: space.margin }}
            ListEmptyComponent={<Text className="text-[17px] leading-[24px] text-muted-foreground">No card matches “{query.trim()}”.</Text>}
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
                  className="min-h-[44px] gap-stack active:opacity-70"
                  style={{ width: tile }}
                >
                  <View>
                    <CardFace card={item} width={tile} />
                    {on ? (
                      <View className="absolute right-[6px] top-[6px] h-[26px] w-[26px] items-center justify-center rounded-full border-hairline border-card bg-primary">
                        <SymbolView {...symbolProps("checkmark")} size={16} tintColor={c.primaryForeground} />
                      </View>
                    ) : null}
                  </View>
                  <View>
                    <Text className={on ? "text-[15px] font-bold leading-[20px] text-primary" : "text-[15px] font-semibold leading-[20px]"}>{item.shortName}</Text>
                    <Text className="text-[13px] leading-[18px] text-muted-foreground">
                      {item.yearlyFeeRupees > 0 ? feeLine(item) : "No annual fee"}
                    </Text>
                  </View>
                </Pressable>
              );
            }}
          />
        )}
        <View className="border-t-hairline border-border bg-background px-margin pt-item" style={{ paddingBottom: insets.bottom + space.item }}>
          <View style={readable}>
            <Button onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} className="min-h-[52px]">
              {held.length === 0 ? "Done" : held.length === 1 ? "Done · 1 card" : `Done · ${held.length} cards`}
            </Button>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
