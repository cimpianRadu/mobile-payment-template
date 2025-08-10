import { useOAuth, useSignUp } from "@clerk/clerk-expo";
import { useCallback, useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";
import { makeRedirectUri } from "expo-auth-session";
import { useNavigation } from "@react-navigation/native";

export function SignUp() {
  const { isLoaded, signUp } = useSignUp();
  const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });
  const navigation = useNavigation<any>();
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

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

      // Navigate to verification screen or handle it in your preferred way
      // For this example, we'll just go back to sign in
      navigation.navigate("SignIn");
    } catch (err: any) {
      setError(err.errors[0].message);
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
      <View style={styles.inputContainer}>
        <TextInput autoCapitalize="none" value={emailAddress} placeholder="Email..." onChangeText={(email) => setEmailAddress(email)} style={styles.input} />
        <TextInput value={password} placeholder="Password..." secureTextEntry={true} onChangeText={(pass) => setPassword(pass)} style={styles.input} />
      </View>

      <Button onPress={onSignUpPress} title="Sign up" />

      <View style={{ height: 10 }} />
      <Button onPress={onGoogleSignUpPress} title="Continue with Google" />

      <Button onPress={() => navigation.navigate("SignIn")} title="Already have an account? Sign in" />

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
