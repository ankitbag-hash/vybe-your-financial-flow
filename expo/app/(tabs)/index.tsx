import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { FlatList, Pressable, View } from "react-native";

import { CardFace } from "@/components/CardFace";
import { CardListFailed, CardRowsSkeleton } from "@/components/CatalogueStates";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { Panel } from "@/components/Panel";
import { PlumHero } from "@/components/PlumHero";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { feeLine, formatRupees, useCatalogue, type PlannerCard } from "@/lib/catalogue";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useSavedPlan } from "@/lib/plan";
import { symbolProps } from "@/lib/symbols";
import { space, useBrand, useThemeColors } from "@/lib/theme";
import { removeCard, restoreCard, useHeldCards } from "@/lib/wallet";

export default function MyCardsScreen() {
  const c = useThemeColors();
  const b = useBrand();
  const clearance = useTabBarClearance();
  const router = useRouter();
  const toast = useToast();
  const held = useHeldCards();
  const catalogue = useCatalogue();
  useSavedPlan();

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
  const ready = catalogue.status === "ready";

  return (
    <View className="flex-1 bg-background">
      {ready && mine.length > 0 ? (
        <PlumHero title="My cards" actions={[{ icon: "plus", label: "Add a card", onPress: add }]}>
          <Text className="pt-item text-[44px] font-extrabold leading-[52px] tracking-tight" style={{ color: b.onHero }}>
            {formatRupees(fees)}
          </Text>
          <Text className="text-[15px] leading-[20px]" style={{ color: b.onHeroMuted }}>
            Yearly fees for {mine.length === 1 ? "this card" : `these ${mine.length} cards`}, before GST and any fee waiver
          </Text>
        </PlumHero>
      ) : (
        <PlumHero title={"Right card.\nEvery spend."} subtitle="Keep the credit cards you hold in one place, and see the line-up that pays you most." />
      )}
      {catalogue.status === "loading" ? (
        <CardRowsSkeleton />
      ) : catalogue.status === "failed" ? (
        <CardListFailed onRetry={catalogue.retry} />
      ) : (
        <FlatList
          data={mine}
          keyExtractor={(card) => card.id}
          contentContainerStyle={{ ...readable, padding: space.margin, paddingBottom: clearance + space.group, flexGrow: 1 }}
          ItemSeparatorComponent={Gap}
          ListFooterComponent={
            mine.length > 0 ? (
              <View className="gap-item pt-group">
                <Button onPress={() => router.push("/best")} className="min-h-[52px]">
                  See my best cards
                </Button>
                <Button variant="tinted" onPress={add} className="min-h-[52px]">
                  Add another card
                </Button>
              </View>
            ) : undefined
          }
          renderItem={({ item }) => (
            <Panel className="flex-row items-center gap-item p-item">
              <CardFace card={item} width={112} />
              <View className="flex-1">
                <Text className="text-[17px] font-semibold leading-[22px]">{item.name}</Text>
                <Text className="text-[15px] leading-[20px] text-muted-foreground">
                  {feeLine(item)}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Remove ${item.name}`}
                onPress={() => remove(item)}
                className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full active:bg-secondary"
              >
                <SymbolView {...symbolProps("xmark")} size={18} tintColor={c.mutedForeground} />
              </Pressable>
            </Panel>
          )}
          ListEmptyComponent={
            <View className="gap-item pt-stack">
              <Text className="text-[22px] font-bold leading-[28px] tracking-tight">Which cards do you have?</Text>
              <Text className="text-[17px] leading-[24px] text-muted-foreground">Pick them from a list. No card numbers.</Text>
              <Button onPress={add} className="mt-stack min-h-[52px]">
                Set up my cards
              </Button>
            </View>
          }
        />
      )}
    </View>
  );
}

function Gap() {
  return <View className="h-item" />;
}
