import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { FlatList, Pressable, View } from "react-native";

import { CardFace } from "@/components/CardFace";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { Notice, RowsSkeleton } from "@/components/Notice";
import { Panel } from "@/components/Panel";
import { PlumHero } from "@/components/PlumHero";
import { Text } from "@/components/ui/Text";
import { useAnswer } from "@/lib/answers";
import { getPlannerHome, type GetPlannerHomeOutput } from "@/lib/api.gen";
import { formatRupees, useCatalogue } from "@/lib/catalogue";
import { readable } from "@/lib/layout";
import { useSavedPlan } from "@/lib/plan";
import { symbolProps } from "@/lib/symbols";
import { space, useBrand, useThemeColors } from "@/lib/theme";
import { useHeldCards } from "@/lib/wallet";

type Use = GetPlannerHomeOutput["uses"][number];

export default function HomeScreen() {
  const c = useThemeColors();
  const b = useBrand();
  const clearance = useTabBarClearance();
  const router = useRouter();
  const held = useHeldCards();
  const catalogue = useCatalogue();
  const { plan, retry: retryPlan } = useSavedPlan();
  const heldKey = held.join(",");
  const canAsk = plan === "ready" && held.length > 0;
  const [answer, again] = useAnswer(canAsk ? heldKey : null, () => getPlannerHome({ heldCardIds: [...held] }));

  const byId = new Map(catalogue.cards.map((card) => [card.id, card]));
  const account = [{ icon: "person.circle" as const, label: "Account", onPress: () => router.push("/account") }];
  const out = answer.status === "ready" && answer.out.hasSpends ? answer.out : null;

  let notice = null;
  if (plan === "signed-out") {
    notice = (
      <Notice
        title="Sign in to see what your cards earn"
        text="Home uses the spends in your saved VybeMoney plan to show what your cards are worth in a year and which card to use for what."
        action="Sign in"
        onPress={() => router.push("/account")}
      />
    );
  } else if (held.length === 0) {
    notice = <Notice title="Start with the cards you hold" text="Tell the app which credit cards you have." action="Set up my cards" onPress={() => router.push("/add")} />;
  } else if (plan === "failed") {
    notice = <Notice title="Your saved plan could not be read" text="Check your connection and try again." action="Try again" onPress={retryPlan} />;
  } else if (plan === "none" || plan === "no-spends" || (answer.status === "ready" && !answer.out.hasSpends)) {
    notice = (
      <Notice
        title="Add your spends first"
        text="Your saved plan has no monthly spends yet. Enter them in the planner at vybemoney.co.in/creditcardplanner. Pay already works for single purchases."
        action="Which card should I pay with?"
        onPress={() => router.push("/pay")}
      />
    );
  } else if (answer.status === "busy") {
    notice = <Notice title="Too many tries just now" text="Please try again in a little while." action="Try again" onPress={again} />;
  } else if (answer.status === "failed" || catalogue.status === "failed") {
    notice = (
      <Notice
        title="Your figures could not be worked out"
        text="Check your connection and try again."
        action="Try again"
        onPress={catalogue.status === "failed" ? catalogue.retry : again}
      />
    );
  } else if (!out || catalogue.status === "loading") {
    notice = <RowsSkeleton label="Working out what your cards earn" />;
  }

  return (
    <View className="flex-1 bg-background">
      {out && out.yearlyValueRupees !== null ? (
        <PlumHero title="Home" actions={account}>
          <Text className="pt-item text-[44px] font-extrabold leading-[52px] tracking-tight" style={{ color: b.onHero }}>
            {formatRupees(out.yearlyValueRupees)}
          </Text>
          <Text className="text-[15px] leading-[20px]" style={{ color: b.onHeroMuted }}>
            Estimated value from your {held.length === 1 ? "card" : `${held.length} cards`} in a year, after yearly fees, on the spends in your saved plan
          </Text>
        </PlumHero>
      ) : (
        <PlumHero title={"Right card.\nEvery spend."} subtitle="Which card to pay with, what your cards earn, and which card to get next." actions={account} />
      )}
      <FlatList
        data={notice ? [] : (out?.uses ?? [])}
        keyExtractor={(u) => u.categoryId}
        contentContainerStyle={{ ...readable, padding: space.margin, paddingBottom: clearance + space.group, gap: space.item }}
        ListHeaderComponent={
          notice ? (
            notice
          ) : (
            <View className="gap-margin pb-stack">
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push("/pay")}
                className="min-h-[56px] flex-row items-center gap-item rounded-[16px] border-hairline border-border bg-card px-inset active:opacity-70"
              >
                <SymbolView {...symbolProps("magnifyingglass")} size={20} tintColor={c.mutedForeground} />
                <Text className="flex-1 text-[17px] leading-[22px] text-muted-foreground">Paying somewhere? Find the card to use</Text>
              </Pressable>
              <Text accessibilityRole="header" className="text-[22px] font-bold leading-[28px] tracking-tight">
                Which card for what
              </Text>
            </View>
          )
        }
        ListEmptyComponent={notice ? undefined : <Text className="text-[17px] leading-[24px] text-muted-foreground">None of your cards earns on the spends in your saved plan.</Text>}
        renderItem={({ item }) => <UseRow use={item} card={byId.get(item.cardId)} />}
        ListFooterComponent={
          notice || !out?.uses.length ? undefined : (
            <Text className="pt-stack text-[13px] leading-[18px] text-muted-foreground">
              Estimates from the monthly spends and settings in your saved plan, with the planner’s current card terms.
            </Text>
          )
        }
      />
    </View>
  );
}

function UseRow({ use, card }: { use: Use; card: ReturnType<typeof useCatalogue>["cards"][number] | undefined }) {
  return (
    <Panel className="gap-stack">
      <View className="flex-row items-center gap-item">
        {card ? <CardFace card={card} width={72} /> : null}
        <View className="flex-1">
          <Text className="text-[15px] leading-[20px] text-muted-foreground">
            {use.categoryName} · {formatRupees(use.monthlySpendRupees)} a month
          </Text>
          <Text className="text-[17px] font-bold leading-[22px]">{card?.shortName ?? "One of your cards"}</Text>
        </View>
        <View className="items-end">
          <Text className={use.yearlyValueRupees < 0 ? "text-[17px] font-bold leading-[22px] text-destructive" : "text-[17px] font-bold leading-[22px]"}>
            {use.yearlyValueRupees < 0 ? "−" : ""}
            {formatRupees(Math.abs(use.yearlyValueRupees))}
          </Text>
          <Text className="text-[13px] leading-[18px] text-muted-foreground">{use.yearlyValueRupees < 0 ? "cost a year" : "a year"}</Text>
        </View>
      </View>
      {use.how ? <Text className="text-[15px] leading-[21px]">{use.how}</Text> : null}
    </Panel>
  );
}
