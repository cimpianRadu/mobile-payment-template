import { useSignUp } from "@clerk/clerk-expo";
import { useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  Home: undefined;
  PublicData: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "SignUp">;

export function SignUp({ navigation }: Props) {
  const { isLoaded, signUp } = useSignUp();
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

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput autoCapitalize="none" value={emailAddress} placeholder="Email..." onChangeText={(email) => setEmailAddress(email)} style={styles.input} />
        <TextInput value={password} placeholder="Password..." secureTextEntry={true} onChangeText={(pass) => setPassword(pass)} style={styles.input} />
      </View>

      <Button onPress={onSignUpPress} title="Sign up" />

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
