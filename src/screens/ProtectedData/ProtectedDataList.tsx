import { Text, FlatList, View, ActivityIndicator, StyleSheet, Pressable, Alert } from "react-native";
import { useDeleteItem } from "../../hooks/useDeleteItem";
import { useEffect, useState } from "react";
import { Card, LoadingSpinner } from "../../components";
import { colors, spacing, textStyles, borderRadius, shadows } from "../../theme";

type ProtectedDataListProps = {
  protectedData: any;
  error: any;
  isLoading: boolean;
  onRefresh: () => void;
};

export const ProtectedDataList = ({ protectedData, error, isLoading, onRefresh }: ProtectedDataListProps) => {
  const areNotItems = protectedData?.items?.length === 0;
  const { deleteItem, error: deleteItemError, isLoading: deleteItemIsLoading } = useDeleteItem();
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);

  useEffect(() => {
    if (deleteItemError) {
      Alert.alert("Error", deleteItemError.message);
      setDeletingItemId(null);
    }
  }, [deleteItemError]);

  const handleDelete = async (id: string) => {
    setDeletingItemId(id);
    await deleteItem(id);
    setDeletingItemId(null);
    onRefresh();
  };

  const renderItem = ({ item }: { item: { id: string; title: string; content: string } }) => (
    <Card style={styles.itemContainer} shadow="sm">
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemDescription} numberOfLines={2}>
          {item.content}
        </Text>
      </View>
      <Pressable onPress={() => handleDelete(item.id)} style={({ pressed }) => [styles.deleteButton, pressed && styles.deleteButtonPressed]}>
        {deletingItemId === item.id ? <ActivityIndicator size="small" color={colors.error[500]} /> : <Text style={styles.deleteButtonText}>✕</Text>}
      </Pressable>
    </Card>
  );

  const renderContent = () => {
    if (error) {
      return (
        <View style={styles.messageContainer}>
          <Card style={styles.errorCard}>
            <Text style={styles.errorTitle}>Error</Text>
            <Text style={styles.errorMessage}>{error.message}</Text>
          </Card>
        </View>
      );
    }
    return areNotItems ? (
      <View style={styles.messageContainer}>
        <Card style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No Items</Text>
          <Text style={styles.emptyMessage}>Add your first item using the form below</Text>
        </Card>
      </View>
    ) : (
      <FlatList
        data={protectedData?.items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderContent()}
      {isLoading && <LoadingSpinner overlay text="Loading data..." />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  listContainer: {
    padding: spacing.lg,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
  },
  itemContent: {
    flex: 1,
    marginRight: spacing.sm,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  itemDescription: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text.secondary,
    lineHeight: 20,
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.error[50],
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.error[200],
  },
  deleteButtonPressed: {
    backgroundColor: colors.error[100],
  },
  deleteButtonText: {
    color: colors.error[600],
    fontSize: 16,
    fontWeight: "600",
  },
  separator: {
    height: spacing.sm,
  },
  messageContainer: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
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
    textAlign: "center",
  },
  errorMessage: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.error[600],
    textAlign: "center",
  },
  emptyCard: {
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  emptyMessage: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text.secondary,
    textAlign: "center",
  },
});
