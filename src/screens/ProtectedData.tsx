import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Alert, FlatList } from "react-native";
import { useGetProtectedData } from "../hooks/useGetProtectedData";
import { useSaveItem } from "../hooks/useSaveItem";

export const ProtectedData = () => {
  const { protectedData, error, isLoading, fetchProtectedData } = useGetProtectedData();
  const { saveItem, error: saveItemError, isLoading: saveItemIsLoading } = useSaveItem();

  // inputs state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (saveItemError) {
      Alert.alert("Error", saveItemError.message);
    }
  }, [protectedData]);

  const areNotItems = protectedData?.items?.length === 0;

  const onSaveItem = async () => {
    await saveItem(title, content);
    setTitle("");
    setContent("");
    await fetchProtectedData();
  };

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  return (
    <View>
      {areNotItems ? <Text>No items found</Text> : <FlatList data={protectedData?.items} renderItem={({ item }) => <Text>{item.title}</Text>} />}
      <View style={{ gap: 10, padding: 10, borderRadius: 10, borderWidth: 1, borderColor: "black", marginHorizontal: 12 }}>
        <Text>Add Item</Text>
        <TextInput placeholder="Title" value={title} onChangeText={setTitle} />
        <TextInput placeholder="Content" value={content} onChangeText={setContent} />
        <Button title="Add Item" onPress={onSaveItem} />
      </View>
    </View>
  );
};
