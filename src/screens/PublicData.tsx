import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useGetPublicData } from "../hooks/useGetPublicData";
import { LoadingSpinner, Card } from "../components";
import { colors, spacing, textStyles, borderRadius } from "../theme";

export const PublicData = () => {
  const { publicData, error, isLoading } = useGetPublicData();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LoadingSpinner text="Loading public data..." />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Card style={styles.errorCard}>
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorMessage}>{error.message}</Text>
        </Card>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Public Data</Text>
        <Text style={styles.subtitle}>This data is available to everyone without authentication</Text>
      </View>

      <Card style={styles.dataCard}>
        <Text style={styles.dataLabel}>Message:</Text>
        {publicData && <Text style={styles.dataValue}>{publicData.message || "No message available"}</Text>}
      </Card>
    </ScrollView>
  );
};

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
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text.secondary,
    textAlign: "center",
    lineHeight: 22,
  },
  dataCard: {
    marginBottom: spacing.lg,
  },
  dataLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  dataValue: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text.secondary,
    backgroundColor: colors.gray[50],
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  errorCard: {
    borderColor: colors.error[200],
    backgroundColor: colors.error[50],
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.error[700],
    marginBottom: spacing.sm,
  },
  errorMessage: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.error[600],
  },
});
