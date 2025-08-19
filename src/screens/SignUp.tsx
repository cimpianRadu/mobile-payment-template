import { useOAuth, useSignUp } from "@clerk/clerk-expo";
import { useCallback, useState } from "react";
import { View, StyleSheet, Text, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { makeRedirectUri } from "expo-auth-session";
import { useNavigation } from "@react-navigation/native";
import { Button, Input, Card } from "../components";
import { colors, spacing, textStyles, borderRadius } from "../theme";

export function SignUp() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });
  const navigation = useNavigation<any>();
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");

  const onSignUpPress = async () => {
    if (!isLoaded) {
      return;
    }

    try {
      await signUp.create({
        emailAddress,
        password,
      });

      // Send email verification code
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err: any) {
      setError(err.errors[0].message);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded) return;
    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({ code });

      if (completeSignUp.createdSessionId) {
        await setActive!({ session: completeSignUp.createdSessionId });
        // User is now signed in; navigation will switch to Home automatically
      }
    } catch (err: any) {
      setError(err?.errors?.[0]?.message || "Invalid or expired code. Please try again.");
    }
  };

  const onGoogleSignUpPress = useCallback(async () => {
    try {
      const redirectUrl = makeRedirectUri({ scheme: "app-auth-mobile", path: "/oauth-native-callback" });
      const { createdSessionId, setActive /* signIn, signUp */ } = await startOAuthFlow({ redirectUrl });

      if (createdSessionId) {
        await setActive!({ session: createdSessionId });
      }
    } catch (err: any) {
      setError(err?.errors?.[0]?.message || "Google sign-up failed. Please try again.");
    }
  }, [startOAuthFlow]);

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{!pendingVerification ? "Create Account" : "Verify Email"}</Text>
          <Text style={styles.subtitle}>
            {!pendingVerification ? "Sign up to get started with your account" : `Enter the 6-digit code we sent to ${emailAddress}`}
          </Text>
        </View>

        <Card style={styles.formCard}>
          {!pendingVerification ? (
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
              <Input label="Password" value={password} onChangeText={setPassword} placeholder="Create a password" secureTextEntry autoComplete="new-password" />
            </View>
          ) : (
            <View style={styles.inputContainer}>
              <Input
                label="Verification Code"
                value={code}
                onChangeText={setCode}
                placeholder="Enter 6-digit code"
                keyboardType="number-pad"
                maxLength={6}
                autoComplete="one-time-code"
              />
            </View>
          )}

          {error && <Text style={styles.error}>{error}</Text>}

          <View style={styles.buttonContainer}>
            {!pendingVerification ? (
              <>
                <Button onPress={onSignUpPress} title="Sign Up" size="lg" />

                <View style={styles.divider}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>or</Text>
                  <View style={styles.dividerLine} />
                </View>

                <Button onPress={onGoogleSignUpPress} title="Continue with Google" variant="outline" size="lg" />
              </>
            ) : (
              <Button onPress={onVerifyPress} title="Verify Email" size="lg" />
            )}
          </View>
        </Card>

        {!pendingVerification && (
          <View style={styles.footer}>
            <Button onPress={() => navigation.navigate("SignIn")} title="Already have an account? Sign in" variant="ghost" />
          </View>
        )}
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
    lineHeight: 22,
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
