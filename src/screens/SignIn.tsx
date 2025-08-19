import { useSignIn, useOAuth } from "@clerk/clerk-expo";
import { useCallback, useState } from "react";
import { View, StyleSheet, Text, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { makeRedirectUri } from "expo-auth-session";
import { useNavigation } from "@react-navigation/native";
import { Button, Input, Card } from "../components";
import { colors, spacing, textStyles, borderRadius } from "../theme";
// create-user is handled in Home via useCreateUser hook after session is active

export function SignIn() {
  const { signIn, isLoaded, setActive } = useSignIn();
  const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });
  const navigation = useNavigation<any>();
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSignInPress = async () => {
    if (!isLoaded) {
      return;
    }

    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      if (signInAttempt.createdSessionId) {
        await setActive!({ session: signInAttempt.createdSessionId });
      }
    } catch (err: any) {
      setError(err.errors[0].message);
    }
  };

  const onGoogleSignInPress = useCallback(async () => {
    try {
      const redirectUrl = makeRedirectUri({ scheme: "app-auth-mobile", path: "/oauth-native-callback" });
      const { createdSessionId, setActive /* signIn, signUp */ } = await startOAuthFlow({ redirectUrl });

      if (createdSessionId) {
        await setActive!({ session: createdSessionId });
        // Best-effort backend create
        // We cannot import useUser here, so fetch from signInAttempt is not available.
        // Rely on Clerk session user via Home effect as the primary path.
      }
    } catch (err: any) {
      setError(err?.errors?.[0]?.message || "Google sign-in failed. Please try again.");
    }
  }, [startOAuthFlow]);

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue to your account</Text>
        </View>

        <Card style={styles.formCard}>
          <View style={styles.inputContainer}>
            <Input
              label="Email"
              value={emailAddress}
              onChangeText={setEmailAddress}
              placeholder="Enter your email"
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
            <Input label="Password" value={password} onChangeText={setPassword} placeholder="Enter your password" secureTextEntry autoComplete="password" />
          </View>

          {error && <Text style={styles.error}>{error}</Text>}

          <View style={styles.buttonContainer}>
            <Button onPress={onSignInPress} title="Sign In" size="lg" />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            <Button onPress={onGoogleSignInPress} title="Continue with Google" variant="outline" size="lg" />
          </View>
        </Card>

        <View style={styles.footer}>
          <Button onPress={() => navigation.navigate("SignUp")} title="Don't have an account? Sign up" variant="ghost" />
          <Button onPress={() => navigation.navigate("PublicData")} title="View Public Data" variant="ghost" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    padding: spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text.secondary,
    textAlign: "center",
  },
  formCard: {
    marginBottom: spacing.lg,
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  buttonContainer: {
    marginTop: spacing.sm,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border.light,
  },
  dividerText: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.text.secondary,
    paddingHorizontal: spacing.md,
  },
  footer: {
    alignItems: "center",
    gap: spacing.sm,
  },
  error: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.error[500],
    textAlign: "center",
    marginBottom: spacing.md,
    backgroundColor: colors.error[50],
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.error[200],
  },
});
