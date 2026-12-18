import { Stack, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardFace } from "@/components/CardFace";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { ApiError, findBestCards, type FindBestCardsOutput } from "@/lib/api.gen";
import { formatRupees, useCatalogue, type PlannerCard } from "@/lib/catalogue";
import { readable } from "@/lib/layout";
import { useSavedPlan } from "@/lib/plan";
import { space, useThemeColors } from "@/lib/theme";
import { useHeldCards } from "@/lib/wallet";

type Lineup = NonNullable<FindBestCardsOutput["startingFresh"]>;
type Answer = { status: "loading" | "failed" | "busy" } | { status: "ready"; out: FindBestCardsOutput };

export default function BestCardsScreen() {
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const held = useHeldCards();
  const catalogue = useCatalogue();
  const { plan, retry: retryPlan } = useSavedPlan();
  const [answer, setAnswer] = useState<Answer>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const heldKey = held.join(",");

  useEffect(() => {
    if (plan !== "ready") return;
    let stale = false;
    setAnswer({ status: "loading" });
    findBestCards({ heldCardIds: heldKey ? heldKey.split(",") : [] })
      .then((out) => {
        if (!stale) setAnswer({ status: "ready", out });
      })
      .catch((e: unknown) => {
        if (!stale) setAnswer({ status: e instanceof ApiError && e.status === 429 ? "busy" : "failed" });
      });
    return () => {
      stale = true;
    };
  }, [plan, heldKey, attempt]);

  const again = useCallback(() => setAttempt((n) => n + 1), []);
  const byId = new Map(catalogue.cards.map((card) => [card.id, card]));

  let body;
  if (plan === "signed-out") {
    body = (
      <Message
        title="Sign in to see your best cards"
        text="Best-card answers use the spends in your saved VybeMoney plan, so they need your account."
        action="Sign in"
        onPress={() => router.push("/account")}
      />
    );
  } else if (plan === "failed") {
    body = <Message title="Your saved plan could not be read" text="Check your connection and try again." action="Try again" onPress={retryPlan} />;
  } else if (plan === "none" || plan === "no-spends" || (answer.status === "ready" && !answer.out.hasSpends)) {
    body = (
      <Message
        title="Add your spends first"
        text="Your saved plan has no monthly spends yet. Enter them in the planner at vybemoney.co.in/creditcardplanner, then come back here."
      />
    );
  } else if (plan === "loading" || answer.status === "loading" || catalogue.status === "loading") {
    body = <Skeleton />;
  } else if (answer.status === "busy") {
    body = <Message title="Too many tries just now" text="Please try again in a little while." action="Try again" onPress={again} />;
  } else if (answer.status !== "ready" || catalogue.status === "failed") {
    body = (
      <Message
        title="Your best cards could not be worked out"
        text="Check your connection and try again."
        action="Try again"
        onPress={catalogue.status === "failed" ? catalogue.retry : again}
      />
    );
  } else {
    const { keepingYours, startingFresh } = answer.out;
    const sameSet = !!keepingYours && !!startingFresh && [...keepingYours.cardIds].sort().join() === [...startingFresh.cardIds].sort().join();
    body = (
      <View className="gap-group">
        {keepingYours ? <LineupBlock title="Keeping your cards" lineup={keepingYours} byId={byId} held={held} /> : null}
        {startingFresh && !sameSet ? (
          <LineupBlock title={keepingYours ? "Starting fresh" : "Best cards for your spends"} lineup={startingFresh} byId={byId} held={held} />
        ) : null}
        <Text className="text-[13px] leading-[18px] text-muted-foreground">
          Estimates from the monthly spends and settings in your saved plan, with the planner’s current card terms. Not advice to apply for a
          card.
        </Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: "Best cards",
          headerShown: true,
          headerShadowVisible: false,
          headerBackTitle: "My cards",
          headerStyle: Platform.OS === "web" ? { backgroundColor: c.background } : undefined,
          contentStyle: { backgroundColor: c.background },
        }}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ ...readable, paddingHorizontal: space.margin, paddingTop: space.inset, paddingBottom: insets.bottom + space.group }}
      >
        {body}
      </ScrollView>
    </>
  );
}

function LineupBlock({ title, lineup, byId, held }: { title: string; lineup: Lineup; byId: Map<string, PlannerCard>; held: readonly string[] }) {
  return (
    <View>
      <Text className="text-[15px] leading-[20px] text-muted-foreground">{title}</Text>
      <Text className="text-[34px] font-bold leading-[41px]" style={{ fontVariant: ["tabular-nums"] }}>
        {formatRupees(lineup.yearlyValueRupees)}
      </Text>
      <Text className="pb-item text-[15px] leading-[20px] text-muted-foreground">Estimated value in a year with these cards</Text>
      {lineup.cardIds.map((id, i) => {
        const card = byId.get(id);
        if (!card) return null;
        return (
          <View key={id}>
            {i > 0 ? <View className="ml-[108px] h-hairline bg-border" /> : null}
            <View className="min-h-[76px] flex-row items-center gap-item py-stack">
              <CardFace card={card} width={96} />
              <View className="flex-1">
                <Text className="text-[17px] font-semibold leading-[22px]">{card.name}</Text>
                <Text className="text-[15px] leading-[20px] text-muted-foreground">{held.includes(id) ? "You hold this card" : "Not in My cards"}</Text>
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Message({ title, text, action, onPress }: { title: string; text: string; action?: string; onPress?: () => void }) {
  return (
    <View className="gap-item pt-group">
      <Text className="text-[22px] font-bold leading-[28px]">{title}</Text>
      <Text className="text-[17px] leading-[22px] text-muted-foreground">{text}</Text>
      {action && onPress ? (
        <Button onPress={onPress} className="mt-stack min-h-[52px]">
          {action}
        </Button>
      ) : null}
    </View>
  );
}

function Skeleton() {
  return (
    <View className="gap-item" accessibilityLabel="Working out your best cards">
      <View className="h-[16px] w-1/3 rounded-[4px] bg-muted" />
      <View className="h-[36px] w-1/2 rounded-[6px] bg-muted" />
      <Text className="pb-stack text-[15px] leading-[20px] text-muted-foreground">Working out your best cards. This can take a few seconds.</Text>
      {[0, 1, 2].map((i) => (
        <View key={i} className="flex-row items-center gap-item">
          <View className="h-[61px] w-[96px] rounded-[8px] bg-muted" />
          <View className="h-[16px] flex-1 rounded-[4px] bg-muted" />
        </View>
      ))}
    </View>
  );
}
