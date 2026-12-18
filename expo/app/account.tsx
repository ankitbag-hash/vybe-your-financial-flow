import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GoogleButton } from "@/components/GoogleButton";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { lovable, NativeSignInError } from "@/integrations/lovable";
import { readable } from "@/lib/layout";
import { useSavedPlan } from "@/lib/plan";
import { signIn, signOut } from "@/lib/supabase-auth";
import { space, useThemeColors } from "@/lib/theme";

const PLAN_LINE = {
  loading: "Reading your saved plan…",
  failed: "Your saved plan could not be read. Check your connection and try again.",
  none: "This account has no saved plan yet. Cards you add here stay on this phone until you start a plan on vybemoney.co.in.",
  "no-spends": "My cards and your saved plan on vybemoney.co.in are kept in step.",
  ready: "My cards and your saved plan on vybemoney.co.in are kept in step.",
  "signed-out": "",
} as const;

export default function AccountScreen() {
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { plan, email, saveFailed, retry } = useSavedPlan();
  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  const withEmail = async () => {
    if (!mail.trim() || !password) {
      setProblem("Enter your email and password.");
      return;
    }
    setBusy(true);
    setProblem("");
    try {
      await signIn(mail.trim(), password);
      setPassword("");
    } catch {
      setProblem("That email and password did not match a VybeMoney account.");
    } finally {
      setBusy(false);
    }
  };

  const withGoogle = async () => {
    setBusy(true);
    setProblem("");
    const result = await lovable.auth.signInWithOAuth("google");
    setBusy(false);
    if (result.error && !(result.error instanceof NativeSignInError && result.error.code === "cancelled")) {
      setProblem("Google sign-in did not finish. Please try again.");
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <Stack.Screen
        options={{
          title: "Account",
          headerShown: true,
          headerShadowVisible: false,
          headerBackTitle: "My cards",
          headerStyle: Platform.OS === "web" ? { backgroundColor: c.background } : undefined,
          contentStyle: { backgroundColor: c.background },
        }}
      />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ ...readable, paddingHorizontal: space.margin, paddingTop: space.inset, paddingBottom: insets.bottom + space.group }}
      >
        {plan === "signed-out" ? (
          <View className="gap-item">
            <Text className="text-[22px] font-bold leading-[28px]">Sign in to VybeMoney</Text>
            <Text className="pb-stack text-[17px] leading-[22px] text-muted-foreground">
              Use the account you use on vybemoney.co.in to bring your saved cards here and get your best cards.
            </Text>
            <GoogleButton onPress={withGoogle} disabled={busy} />
            <Input
              value={mail}
              onChangeText={setMail}
              placeholder="Email"
              accessibilityLabel="Email"
              keyboardType="email-address"
              textContentType="emailAddress"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect={false}
              className="mt-stack min-h-[52px]"
            />
            <Input
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              accessibilityLabel="Password"
              secureTextEntry
              textContentType="password"
              autoComplete="current-password"
              returnKeyType="go"
              onSubmitEditing={withEmail}
              className="min-h-[52px]"
            />
            {problem ? <Text className="text-[15px] leading-[20px] text-destructive">{problem}</Text> : null}
            <Button onPress={withEmail} disabled={busy} className="min-h-[52px]">
              {busy ? "Signing in…" : "Sign in"}
            </Button>
            <Text className="pt-stack text-[15px] leading-[20px] text-muted-foreground">
              New accounts and password resets are on vybemoney.co.in. You can use My cards without an account.
            </Text>
          </View>
        ) : (
          <View className="gap-item">
            <Text className="text-[15px] leading-[20px] text-muted-foreground">Signed in as</Text>
            <Text className="text-[22px] font-bold leading-[28px]">{email ?? "Your VybeMoney account"}</Text>
            <Text className="pb-stack text-[17px] leading-[22px] text-muted-foreground">
              {saveFailed ? "Your latest card changes are on this phone but could not be saved to your account yet." : PLAN_LINE[plan]}
            </Text>
            {plan === "failed" || saveFailed ? (
              <Button onPress={retry} className="min-h-[52px]">
                Try again
              </Button>
            ) : (
              <Button onPress={() => router.back()} className="min-h-[52px]">
                Done
              </Button>
            )}
            <Button variant="tinted" onPress={() => void signOut()} className="min-h-[52px]">
              Sign out
            </Button>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
