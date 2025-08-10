import { useOAuth, useSignUp } from "@clerk/clerk-expo";
import { useCallback, useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";
import { makeRedirectUri } from "expo-auth-session";
import { useNavigation } from "@react-navigation/native";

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
    <View style={styles.container}>
      {!pendingVerification ? (
        <>
          <View style={styles.inputContainer}>
            <TextInput
              autoCapitalize="none"
              value={emailAddress}
              placeholder="Email..."
              onChangeText={(email) => setEmailAddress(email)}
              style={styles.input}
            />
            <TextInput value={password} placeholder="Password..." secureTextEntry={true} onChangeText={(pass) => setPassword(pass)} style={styles.input} />
          </View>

          <Button onPress={onSignUpPress} title="Sign up" />

          <View style={{ height: 10 }} />
          <Button onPress={onGoogleSignUpPress} title="Continue with Google" />

          <Button onPress={() => navigation.navigate("SignIn")} title="Already have an account? Sign in" />
        </>
      ) : (
        <>
          <View style={styles.inputContainer}>
            <Text>Enter the 6-digit code we emailed to {emailAddress}</Text>
            <TextInput autoCapitalize="none" value={code} placeholder="Verification code" onChangeText={(c) => setCode(c)} style={styles.input} />
          </View>
          <Button onPress={onVerifyPress} title="Verify email" />
        </>
      )}

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  inputContainer: {
    gap: 20,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 10,
  },
  error: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
});
