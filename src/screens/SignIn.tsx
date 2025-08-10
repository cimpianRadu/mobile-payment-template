import { useSignIn, useOAuth } from "@clerk/clerk-expo";
import { useCallback, useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";
import { makeRedirectUri } from "expo-auth-session";
import { useNavigation } from "@react-navigation/native";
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
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput autoCapitalize="none" value={emailAddress} placeholder="Email..." onChangeText={(email) => setEmailAddress(email)} style={styles.input} />
        <TextInput value={password} placeholder="Password..." secureTextEntry={true} onChangeText={(pass) => setPassword(pass)} style={styles.input} />
      </View>

      <Button onPress={onSignInPress} title="Sign in" />

      <View style={{ height: 10 }} />
      <Button onPress={onGoogleSignInPress} title="Continue with Google" />

      <Button onPress={() => navigation.navigate("SignUp")} title="Don't have an account? Sign up" />

      <Button onPress={() => navigation.navigate("PublicData")} title="Public Data" />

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
