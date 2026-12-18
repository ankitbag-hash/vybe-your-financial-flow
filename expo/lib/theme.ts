import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// VybeMoney Cards: the planner's plum band and coral call, with issuer card faces as the lead of every row.
// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#f7f4f5",
    foreground: "#1e1219",
    card: "#ffffff",
    cardForeground: "#1e1219",
    primary: "#5b2847",
    primaryForeground: "#ffffff",
    secondary: "#efe6eb",
    secondaryForeground: "#1e1219",
    muted: "#efe6eb",
    mutedForeground: "#6e5b67",
    destructive: "#a3322d",
    destructiveForeground: "#ffffff",
    border: "#e6dde2",
    input: "#efe6eb",
    cta: "#f08a6b",
    ctaForeground: "#2a0e06",
  },
  dark: {
    background: "#0f0c0e",
    foreground: "#f4eef1",
    card: "#1b1719",
    cardForeground: "#f4eef1",
    primary: "#f08a6b",
    primaryForeground: "#2a0e06",
    secondary: "#2c2629",
    secondaryForeground: "#f4eef1",
    muted: "#2c2629",
    mutedForeground: "#a99aa2",
    destructive: "#f29a9a",
    destructiveForeground: "#2a0e06",
    border: "#332c30",
    input: "#2c2629",
    cta: "#f08a6b",
    ctaForeground: "#2a0e06",
  },
} as const;

// The website planner's look: the plum band behind every screen title, the coral call, and the lift under white panels.
export const brand = {
  light: {
    hero: ["#632a4c", "#3b1a2f", "#1e1219"],
    cta: ["#fcc6b1", "#f59d7f", "#f08a6b", "#d9714f"],
    onHero: "#ffffff",
    onHeroMuted: "rgba(255,255,255,0.76)",
    heroFill: "rgba(255,255,255,0.14)",
    lift: "0 1px 2px rgba(46,18,38,0.06), 0 8px 20px rgba(46,18,38,0.07)",
  },
  dark: {
    hero: ["#4e2139", "#2b1423", "#171014"],
    cta: ["#fcc6b1", "#f59d7f", "#f08a6b", "#d9714f"],
    onHero: "#ffffff",
    onHeroMuted: "rgba(255,255,255,0.76)",
    heroFill: "rgba(255,255,255,0.14)",
    lift: "0 0 0 rgba(0,0,0,0)",
  },
} as const;

// The website's typeface, one family per weight (a custom font has no synthetic bold on a phone).
export const fonts = {
  regular: "SchibstedGrotesk_400Regular",
  medium: "SchibstedGrotesk_500Medium",
  semibold: "SchibstedGrotesk_600SemiBold",
  bold: "SchibstedGrotesk_700Bold",
  extrabold: "SchibstedGrotesk_800ExtraBold",
} as const;

/** The font family for the weight a className asks for. */
export function fontFor(className?: string): string {
  const c = className ?? "";
  if (c.includes("font-extrabold")) return fonts.extrabold;
  if (c.includes("font-bold")) return fonts.bold;
  if (c.includes("font-semibold")) return fonts.semibold;
  if (c.includes("font-medium")) return fonts.medium;
  return fonts.regular;
}

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

export function useBrand() {
  return brand[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
