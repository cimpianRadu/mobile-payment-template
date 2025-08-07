import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useGetProtectedData } from "../../hooks/useGetProtectedData";
import { useSaveItem } from "../../hooks/useSaveItem";
import { ProtectedDataList } from "./ProtectedDataList";

export const ProtectedData = () => {
  const { protectedData, error: fetchError, isLoading: fetchIsLoading, fetchProtectedData } = useGetProtectedData();
  const { saveItem, error: saveItemError, isLoading: saveItemIsLoading } = useSaveItem();

  // inputs state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (saveItemError) {
      Alert.alert("Error", saveItemError.message);
    }
  }, [saveItemError]);

  const onSaveItem = async () => {
    await saveItem(title, content);
    setTitle("");
    setContent("");
    await fetchProtectedData();
  };

  const onMockUnAuthorized = async () => {
    await fetchProtectedData(true);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <View style={styles.listContainer}>
        <ProtectedDataList protectedData={protectedData} error={fetchError} isLoading={fetchIsLoading} onRefresh={fetchProtectedData} />
      </View>

      <View style={styles.formContainer}>
        {saveItemIsLoading && <Text style={styles.loadingText}>Loading...</Text>}
        <Text style={styles.formTitle}>Add Item</Text>
        <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
        <TextInput style={[styles.input, styles.contentInput]} placeholder="Content" value={content} onChangeText={setContent} multiline numberOfLines={3} />
        <View style={styles.buttonContainer}>
          <Button title="Add Item" onPress={onSaveItem} />
          <Button title="Mock UnAuthorized" onPress={onMockUnAuthorized} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  listContainer: {
    flex: 1,
  },
  formContainer: {
    padding: 16,
    backgroundColor: "#fff",
    gap: 12,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    borderWidth: 1,
    borderColor: "#e1e1e1",
    // Add a subtle shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e1e1e1",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#f8f8f8",
  },
  contentInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  loadingText: {
    textAlign: "center",
    color: "#666",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
  },
});
