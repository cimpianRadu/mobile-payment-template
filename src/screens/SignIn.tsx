import { useSignIn } from "@clerk/clerk-expo";
import { useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  Home: undefined;
  PublicData: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "SignIn">;

export function SignIn({ navigation }: Props) {
  const { signIn, isLoaded } = useSignIn();
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSignInPress = async () => {
    if (!isLoaded) {
      return;
    }

    try {
      const completeSignIn = await signIn.create({
        identifier: emailAddress,
        password,
      });

      // Complete the sign-in process
      await completeSignIn.signIn();

      // Navigation will happen automatically due to auth state change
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

      <Button onPress={onSignInPress} title="Sign in" />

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
