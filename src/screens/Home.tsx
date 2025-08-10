import { useAuth, useUser } from "@clerk/clerk-expo";
import { View, Text, Button, StyleSheet, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { useEnsureUserCreated } from "../hooks/useEnsureUserCreated";

export function Home() {
  const { signOut, getToken } = useAuth();
  const { user } = useUser();
  const [token, setToken] = useState<string | null>(null);
  const navigation = useNavigation();

  // Ensure user exists in backend - much cleaner than UserBootstrapper component
  useEnsureUserCreated();

  const fetchToken = async () => {
    try {
      const jwt = await getToken();
      setToken(jwt);
      // Log the token to console for easy copying
      console.log("\n=== JWT TOKEN ===\n", jwt, "\n================\n");
    } catch (err) {
      console.error("Error fetching token:", err);
      setToken(null);
    }
  };

  useEffect(() => {
    fetchToken();
  }, []);

  const getProtectedData = async () => {
    navigation.navigate("ProtectedData" as never);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome {user?.emailAddresses[0]?.emailAddress}</Text>

      <Text style={styles.subtitle}>Your JWT Token:</Text>
      <Text style={styles.token} numberOfLines={3} ellipsizeMode="tail">
        {token || "Loading token..."}
      </Text>

      <View style={styles.buttonContainer}>
        <Button onPress={getProtectedData} title="Get Protected Data" />
        <Button onPress={fetchToken} title="Refresh Token" />
        <View style={styles.buttonSpacer} />
        <Button onPress={() => signOut()} title="Sign out" color="#ff4444" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  token: {
    fontSize: 14,
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 8,
    width: "100%",
    marginBottom: 30,
    overflow: "hidden",
  },
  buttonContainer: {
    width: "100%",
    marginTop: 10,
  },
  buttonSpacer: {
    height: 15,
  },
});
