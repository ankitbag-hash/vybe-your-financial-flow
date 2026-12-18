import { Stack, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { FlatList, Platform, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardFace } from "@/components/CardFace";
import { CardListFailed, CardRowsSkeleton } from "@/components/CatalogueStates";
import { HeaderActions } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { feeLine, formatRupees, useCatalogue, type PlannerCard } from "@/lib/catalogue";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useSavedPlan } from "@/lib/plan";
import { symbolProps } from "@/lib/symbols";
import { space, useThemeColors } from "@/lib/theme";
import { removeCard, restoreCard, useHeldCards } from "@/lib/wallet";

export default function MyCardsScreen() {
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();
  const held = useHeldCards();
  const catalogue = useCatalogue();
  const { plan } = useSavedPlan();

  const byId = new Map(catalogue.cards.map((card) => [card.id, card]));
  const mine = held.map((id) => byId.get(id)).filter((card): card is PlannerCard => !!card);
  const fees = mine.reduce((sum, card) => sum + card.yearlyFeeRupees, 0);

  const remove = (card: PlannerCard) => {
    const index = held.indexOf(card.id);
    removeCard(card.id);
    tick();
    toast.show({ message: `${card.shortName} removed`, action: { label: "Undo", onPress: () => restoreCard(card.id, index) } });
  };

  const add = () => router.push("/add");

  return (
    <>
      <Stack.Screen
        options={{
          title: "My cards",
          headerShown: true,
          headerLargeTitleEnabled: true,
          headerShadowVisible: false,
          headerStyle: Platform.OS === "web" ? { backgroundColor: c.background } : undefined,
          contentStyle: { backgroundColor: c.background },
        }}
      />
      <HeaderActions
        actions={[
          { icon: "person.circle", label: plan === "signed-out" ? "Sign in" : "Account", onPress: () => router.push("/account") },
          { icon: "plus", label: "Add a card", onPress: add },
        ]}
      />
      {catalogue.status === "loading" ? (
        <CardRowsSkeleton />
      ) : catalogue.status === "failed" ? (
        <CardListFailed onRetry={catalogue.retry} />
      ) : (
        <FlatList
          data={mine}
          keyExtractor={(card) => card.id}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={{ ...readable, paddingHorizontal: space.margin, paddingBottom: insets.bottom + space.group, flexGrow: 1 }}
          ListHeaderComponent={
            mine.length > 0 ? (
              <View className="pb-group pt-inset">
                <Text className="text-[34px] font-bold leading-[41px]" style={{ fontVariant: ["tabular-nums"] }}>
                  {formatRupees(fees)}
                </Text>
                <Text className="text-[15px] leading-[20px] text-muted-foreground">
                  Yearly fees for {mine.length === 1 ? "this card" : `these ${mine.length} cards`}, before GST and any fee waiver
                </Text>
              </View>
            ) : undefined
          }
          ItemSeparatorComponent={Separator}
          ListFooterComponent={
            mine.length > 0 ? (
              <Button onPress={() => router.push("/best")} className="mt-group min-h-[52px]">
                See my best cards
              </Button>
            ) : undefined
          }
          renderItem={({ item }) => (
            <View className="min-h-[76px] flex-row items-center gap-item py-stack">
              <CardFace card={item} width={96} />
              <View className="flex-1">
                <Text className="text-[17px] font-semibold leading-[22px]">{item.name}</Text>
                <Text className="text-[15px] leading-[20px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                  {feeLine(item)}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Remove ${item.name}`}
                onPress={() => remove(item)}
                className="min-h-[44px] min-w-[44px] items-center justify-center rounded-control active:bg-secondary"
              >
                <SymbolView {...symbolProps("xmark")} size={18} tintColor={c.mutedForeground} />
              </Pressable>
            </View>
          )}
          ListEmptyComponent={
            <View className="flex-1 justify-center gap-item pb-hero">
              <Text className="text-[22px] font-bold leading-[28px]">No cards here yet</Text>
              <Text className="text-[17px] leading-[22px] text-muted-foreground">
                Add the credit cards you hold to keep them and their yearly fees in one place.
              </Text>
              <Button onPress={add} className="mt-stack min-h-[52px]">
                Add a card
              </Button>
            </View>
          }
        />
      )}
    </>
  );
}

function Separator() {
  return <View className="ml-[108px] h-hairline bg-border" />;
}
