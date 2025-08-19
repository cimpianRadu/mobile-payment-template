import { useAuth, useUser } from "@clerk/clerk-expo";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { useEnsureUserCreated } from "../hooks/useEnsureUserCreated";
import { Button, Card } from "../components";
import { colors, spacing, textStyles, borderRadius } from "../theme";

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
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>{user?.emailAddresses[0]?.emailAddress}</Text>
      </View>

      <Card style={styles.tokenCard}>
        <Text style={styles.tokenLabel}>Your JWT Token:</Text>
        <Text style={styles.token} numberOfLines={4} ellipsizeMode="tail">
          {token || "Loading token..."}
        </Text>
        <Button onPress={fetchToken} title="Refresh Token" variant="outline" size="sm" />
      </Card>

      <View style={styles.buttonContainer}>
        <Button onPress={getProtectedData} title="View Protected Data" size="lg" />
      </View>

      <View style={styles.footer}>
        <Button onPress={() => signOut()} title="Sign Out" variant="destructive" size="base" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.background.secondary,
    padding: spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.xl,
    marginTop: spacing.lg,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text.secondary,
    textAlign: "center",
  },
  tokenCard: {
    marginBottom: spacing.xl,
  },
  tokenLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  token: {
    fontSize: 14,
    fontWeight: "400",
    backgroundColor: colors.gray[100],
    color: colors.text.secondary,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.md,
    fontFamily: "monospace",
    lineHeight: 18,
  },
  buttonContainer: {
    marginBottom: spacing.xl,
  },
  footer: {
    marginTop: "auto",
    paddingTop: spacing.xl,
  },
});
