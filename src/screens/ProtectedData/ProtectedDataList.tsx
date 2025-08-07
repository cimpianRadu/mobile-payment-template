import { Text, FlatList, View, ActivityIndicator, StyleSheet } from "react-native";

type ProtectedDataListProps = {
  protectedData: any;
  error: any;
  isLoading: boolean;
};

export const ProtectedDataList = ({ protectedData, error, isLoading }: ProtectedDataListProps) => {
  const areNotItems = protectedData?.items?.length === 0;

  const renderItem = ({ item }: { item: { id: string; title: string; content: string } }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemContent} numberOfLines={2}>
        {item.content}
      </Text>
    </View>
  );

  const renderContent = () => {
    if (error) {
      return <Text style={styles.messageText}>Error: {error.message}</Text>;
    }
    return areNotItems ? (
      <Text style={styles.messageText}>No items found</Text>
    ) : (
      <FlatList
        data={protectedData?.items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderContent()}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="small" color="#0066cc" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255,255,255,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  listContainer: {
    padding: 16,
  },
  itemContainer: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#1a1a1a",
  },
  itemContent: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 20,
  },
  separator: {
    height: 12,
  },
  messageText: {
    textAlign: "center",
    fontSize: 16,
    color: "#666666",
    padding: 16,
  },
});
