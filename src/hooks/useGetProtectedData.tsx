import { useAuth } from "@clerk/clerk-expo";
import { useState } from "react";

import { useEffect } from "react";

export const useGetProtectedData = () => {
  const [protectedData, setProtectedData] = useState<any>(null);
  const [error, setError] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { getToken } = useAuth();

  const fetchProtectedData = async () => {
    const token = await getToken();
    try {
      setIsLoading(true);

      const response = await fetch(process.env.EXPO_PUBLIC_SERVER + "/protected/items", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("On fetch protected data", response.status);
      if (response.status < 200 || response.status >= 300) {
        throw new Error("Failed to fetch protected data");
      }
      const data = await response.json();
      setProtectedData(data);
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProtectedData();
  }, []);

  return { protectedData, error, isLoading, fetchProtectedData };
};
