import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Pressable, View } from "react-native";

import { CardFace } from "@/components/CardFace";
import { useTabBarClearance } from "@/components/floating-tab-bar";
import { Notice, RowsSkeleton } from "@/components/Notice";
import { Panel } from "@/components/Panel";
import { PlumHero } from "@/components/PlumHero";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { useAnswer } from "@/lib/answers";
import { findCardToPay, listPayPlaces, type ListPayPlacesOutput } from "@/lib/api.gen";
import { formatRupees, useCatalogue } from "@/lib/catalogue";
import { readable } from "@/lib/layout";
import { placesMatching, readAmount, type Place } from "@/lib/pay";
import { useSavedPlan } from "@/lib/plan";
import { useSession } from "@/lib/supabase-auth";
import { space } from "@/lib/theme";
import { useHeldCards } from "@/lib/wallet";

let placesMemo: ListPayPlacesOutput | null = null;

export default function PayScreen() {
  const clearance = useTabBarClearance();
  const router = useRouter();
  const held = useHeldCards();
  const catalogue = useCatalogue();
  useSavedPlan();
  const signedIn = !!useSession().session;

  const [places, retryPlaces] = useAnswer(signedIn ? "places" : null, async () => (placesMemo ??= await listPayPlaces()));
  const [query, setQuery] = useState("");
  const [place, setPlace] = useState<Place | null>(null);
  const [amountText, setAmountText] = useState("1000");
  const amount = readAmount(amountText);

  // Ask a moment after the amount stops changing, not on every digit.
  const [asked, setAsked] = useState<string | null>(null);
  const want = place && amount && held.length ? `${place.categoryId}|${amount}|${held.join(",")}` : null;
  useEffect(() => {
    const t = setTimeout(() => setAsked(want), 400);
    return () => clearTimeout(t);
  }, [want]);
  const [answer, again] = useAnswer(asked, () => findCardToPay({ heldCardIds: [...held], categoryId: place!.categoryId, amountRupees: amount! }));

  const list = places.status === "ready" ? places.out : null;
  const shown = useMemo(() => (list ? placesMatching(list, query) : []), [list, query]);
  const byId = new Map(catalogue.cards.map((card) => [card.id, card]));

  let body;
  if (!signedIn) {
    body = (
      <Notice
        title="Sign in to find the card to pay with"
        text="The planner works this out for your VybeMoney account, so monthly limits on your cards are counted."
        action="Sign in"
        onPress={() => router.push("/account")}
      />
    );
  } else if (held.length === 0) {
    body = <Notice title="Start with the cards you hold" text="Tell the app which credit cards you have." action="Set up my cards" onPress={() => router.push("/add")} />;
  } else if (places.status === "failed" || places.status === "busy") {
    body = <Notice title="The list of shops could not be loaded" text="Check your connection and try again." action="Try again" onPress={retryPlaces} />;
  } else if (!list) {
    body = <RowsSkeleton label="Loading the list of shops" />;
  }

  if (body) {
    return (
      <View className="flex-1 bg-background">
        <PlumHero title="Pay" subtitle="Which of your cards to use, right now." />
        <View style={{ ...readable, padding: space.margin }}>{body}</View>
      </View>
    );
  }

  if (place) {
    const cards = answer.status === "ready" ? answer.out.cards : [];
    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View className="flex-1 bg-background">
          <PlumHero title={place.name} subtitle={place.categoryName === place.name ? undefined : place.categoryName}>
            <Input
              value={amountText}
              onChangeText={setAmountText}
              placeholder="Amount in ₹"
              accessibilityLabel="Amount in rupees"
              keyboardType="number-pad"
              returnKeyType="done"
              className="mt-inset min-h-[52px] rounded-[16px] bg-card"
            />
          </PlumHero>
          <FlatList
            data={cards}
            keyExtractor={(card) => card.cardId}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ ...readable, padding: space.margin, paddingBottom: clearance + space.group, gap: space.item }}
            ListHeaderComponent={
              !amount ? (
                <Notice title="Enter the amount" text="Type how much you are paying, in rupees." />
              ) : answer.status === "busy" ? (
                <Notice title="Too many tries just now" text="Please try again in a little while." action="Try again" onPress={again} />
              ) : answer.status === "failed" ? (
                <Notice title="The answer could not be worked out" text="Check your connection and try again." action="Try again" onPress={again} />
              ) : answer.status !== "ready" ? (
                <RowsSkeleton label="Working out the card to pay with" />
              ) : undefined
            }
            renderItem={({ item, index }) => {
              const card = byId.get(item.cardId);
              const loss = item.valueRupees < 0;
              return (
                <Panel className="gap-stack">
                  {index === 0 && item.valueRupees > 0 ? <Text className="text-[15px] font-semibold leading-[20px] text-primary">Best of your cards</Text> : null}
                  <View className="flex-row items-center gap-item">
                    {card ? <CardFace card={card} width={72} /> : null}
                    <Text className="flex-1 text-[17px] font-bold leading-[22px]">{card?.shortName ?? "One of your cards"}</Text>
                    <View className="items-end">
                      <Text className={loss ? "text-[20px] font-extrabold leading-[26px] text-destructive" : "text-[20px] font-extrabold leading-[26px]"}>
                        {loss ? "−" : ""}
                        {formatRupees(Math.abs(item.valueRupees))}
                      </Text>
                      <Text className="text-[13px] leading-[18px] text-muted-foreground">
                        {loss ? "cost" : item.valueRupees === 0 ? "nothing back" : "back"} on {formatRupees(amount ?? 0)}
                      </Text>
                    </View>
                  </View>
                  {item.how ? <Text className="text-[15px] leading-[21px]">{item.how}</Text> : null}
                </Panel>
              );
            }}
            ListFooterComponent={
              <View className="gap-item pt-stack">
                {answer.status === "ready" && amount ? (
                  <Text className="text-[13px] leading-[18px] text-muted-foreground">
                    Estimated value of the points or cashback, with the planner’s current card terms and the settings in your saved plan.
                  </Text>
                ) : null}
                <Button variant="tinted" onPress={() => setPlace(null)} className="min-h-[52px]">
                  Look up another place
                </Button>
              </View>
            }
          />
        </View>
      </KeyboardAvoidingView>
    );
  }

  const popular = list && !query.trim() ? list.popularMerchantIds.flatMap((id) => shown.filter((p) => p.id === "m:" + id)) : [];
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View className="flex-1 bg-background">
        <PlumHero title="Pay" subtitle="Which of your cards to use, right now.">
          <Input
            value={query}
            onChangeText={setQuery}
            placeholder="Where are you paying?"
            accessibilityLabel="Where are you paying?"
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            clearButtonMode="while-editing"
            className="mt-inset min-h-[52px] rounded-[16px] bg-card"
          />
        </PlumHero>
        <FlatList
          data={shown}
          keyExtractor={(p) => p.id}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ ...readable, padding: space.margin, paddingBottom: clearance + space.group }}
          ListHeaderComponent={
            popular.length ? (
              <View className="gap-item pb-margin">
                <Text accessibilityRole="header" className="text-[15px] font-semibold leading-[20px] text-muted-foreground">
                  Popular
                </Text>
                <View className="flex-row flex-wrap gap-stack">
                  {popular.map((p) => (
                    <Pressable
                      key={p.id}
                      accessibilityRole="button"
                      onPress={() => setPlace(p)}
                      className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-hairline border-border bg-card px-inset active:opacity-70"
                    >
                      <Text className="text-[15px] font-semibold leading-[20px]">{p.name}</Text>
                    </Pressable>
                  ))}
                </View>
                <Text accessibilityRole="header" className="pt-stack text-[15px] font-semibold leading-[20px] text-muted-foreground">
                  A to Z
                </Text>
              </View>
            ) : undefined
          }
          ListEmptyComponent={<Text className="text-[17px] leading-[24px] text-muted-foreground">Nothing matches “{query.trim()}”. Try the kind of spend, such as dining or fuel.</Text>}
          ItemSeparatorComponent={Separator}
          renderItem={({ item }) => (
            <Pressable accessibilityRole="button" onPress={() => setPlace(item)} className="min-h-[56px] justify-center py-stack active:opacity-70">
              <Text className="text-[17px] font-semibold leading-[22px]">{item.name}</Text>
              {item.categoryName !== item.name ? <Text className="text-[14px] leading-[19px] text-muted-foreground">{item.categoryName}</Text> : null}
            </Pressable>
          )}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

function Separator() {
  return <View className="h-hairline bg-border" />;
}
