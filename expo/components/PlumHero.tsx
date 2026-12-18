import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import type { SFSymbol } from "expo-symbols";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { radius, space, useBrand } from "@/lib/theme";

type HeroAction = { icon: SFSymbol; label: string; onPress: () => void };

/** The plum band at the top of every screen, as on the website planner: brand or back, the title, and what leads. */
export function PlumHero({
  title,
  subtitle,
  back,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  actions?: HeroAction[];
  children?: ReactNode;
}) {
  const b = useBrand();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <LinearGradient
      colors={b.hero}
      start={{ x: 0.9, y: 0 }}
      end={{ x: 0.2, y: 1 }}
      style={{
        paddingTop: insets.top + space.stack,
        paddingBottom: space.margin,
        paddingHorizontal: space.margin,
        borderBottomLeftRadius: radius.hero,
        borderBottomRightRadius: radius.hero,
      }}
    >
      <View style={readable}>
        <View className="min-h-[44px] flex-row items-center justify-between">
          {back ? (
            <RoundButton icon="chevron.left" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} />
          ) : (
            <Text className="text-[20px] font-extrabold leading-[26px] tracking-tight" style={{ color: b.onHero }}>
              VybeMoney
            </Text>
          )}
          <View className="flex-row gap-stack">
            {(actions ?? []).map((a) => (
              <RoundButton key={a.label} {...a} />
            ))}
          </View>
        </View>
        <Text accessibilityRole="header" className="pt-item text-[30px] font-extrabold leading-[36px] tracking-tight" style={{ color: b.onHero }}>
          {title}
        </Text>
        {subtitle ? (
          <Text className="pt-inline text-[16px] leading-[22px]" style={{ color: b.onHeroMuted }}>
            {subtitle}
          </Text>
        ) : null}
        {children}
      </View>
    </LinearGradient>
  );
}

function RoundButton({ icon, label, onPress }: HeroAction) {
  const b = useBrand();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="min-h-[44px] min-w-[44px] items-center justify-center rounded-full active:opacity-70"
      style={{ backgroundColor: b.heroFill }}
    >
      <SymbolView {...symbolProps(icon)} size={20} tintColor={b.onHero} />
    </Pressable>
  );
}
