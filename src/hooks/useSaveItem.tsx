import { useAuth } from "@clerk/clerk-expo";
import { useState } from "react";

export const useSaveItem = () => {
  const [error, setError] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { getToken } = useAuth();

  const saveItem = async (title: string, content: string) => {
    try {
      setIsLoading(true);
      const token = await getToken();
      const response = await fetch(process.env.EXPO_PUBLIC_SERVER + "/protected/create-item", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });
      console.log("On save item", response.status);
      if (response.status < 200 || response.status >= 300) {
        throw new Error("Failed to save item");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  return { saveItem, error, isLoading };
};
