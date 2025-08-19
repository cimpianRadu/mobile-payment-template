import React, { useEffect, useState } from "react";
import { View, Text, Alert, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useGetProtectedData } from "../../hooks/useGetProtectedData";
import { useSaveItem } from "../../hooks/useSaveItem";
import { ProtectedDataList } from "./ProtectedDataList";
import { Button, Input, Card, LoadingSpinner } from "../../components";
import { colors, spacing, textStyles, borderRadius, shadows } from "../../theme";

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

      <Card style={styles.formContainer} shadow="lg">
        {saveItemIsLoading && <LoadingSpinner text="Saving item..." />}

        <Text style={styles.formTitle}>Add New Item</Text>

        <View style={styles.inputContainer}>
          <Input label="Title" placeholder="Enter title" value={title} onChangeText={setTitle} containerStyle={styles.inputWrapper} />
          <Input
            label="Content"
            placeholder="Enter content"
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={3}
            style={styles.contentInput}
            containerStyle={styles.inputWrapper}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Add Item" onPress={onSaveItem} disabled={!title.trim() || !content.trim() || saveItemIsLoading} size="base" />
          <Button title="Test Unauthorized" onPress={onMockUnAuthorized} variant="outline" size="base" />
        </View>
      </Card>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  listContainer: {
    flex: 1,
  },
  formContainer: {
    borderTopRightRadius: borderRadius.xl,
    borderTopLeftRadius: borderRadius.xl,
    borderBottomRightRadius: 0,
    borderBottomLeftRadius: 0,
    marginTop: spacing.sm,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: spacing.md,
    textAlign: "center",
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  inputWrapper: {
    marginBottom: spacing.sm,
  },
  contentInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between",
    alignItems: "center",
  },
});
