import { useEffect, useState } from "react";

export const useGetPublicData = () => {
  const [publicData, setPublicData] = useState<any>(null);
  const [error, setError] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchPublicData = async () => {
      console.log(process.env.EXPO_PUBLIC_SERVER);
      try {
        setIsLoading(true);
        const response = await fetch(process.env.EXPO_PUBLIC_SERVER + "/public/public");

        const data = await response.json();
        console.log("On fetch public data", response.status);
        if (response.status < 200 || response.status >= 300) {
          throw new Error("Failed to fetch public data");
        }
        setPublicData(data);
      } catch (error) {
        console.log("Error fetching public data", error);
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPublicData();
  }, []);

  return { publicData, error, isLoading };
};
