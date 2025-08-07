import { useAuth } from "@clerk/clerk-expo";
import { useState } from "react";

export const useDeleteItem = () => {
  const [error, setError] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { getToken } = useAuth();

  const deleteItem = async (id: string) => {
    setIsLoading(true);
    const token = await getToken();
    try {
      const response = await fetch(process.env.EXPO_PUBLIC_SERVER + "/protected/delete-item/", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ itemId: id }),
      });
      console.log("On delete item", response.status);
      if (response.status < 200 || response.status >= 300) {
        if (response.status === 401) {
          throw new Error("Unauthorized");
        }
        if (response.status === 403) {
          throw new Error("Forbidden");
        }
        throw new Error("Failed to delete item");
      }
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteItem, error, isLoading };
};
