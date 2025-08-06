import { View, Text } from "react-native";
import { useGetPublicData } from "../hooks/useGetPublicData";

export const PublicData = () => {
  const { publicData, error, isLoading } = useGetPublicData();

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  return (
    <View>
      <Text>Public Data</Text>
      {publicData && <Text>{publicData?.message}</Text>}
    </View>
  );
};
