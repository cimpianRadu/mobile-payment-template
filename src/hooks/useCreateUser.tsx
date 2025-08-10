import { useState, useCallback } from "react";

export const useCreateUser = () => {
  const [error, setError] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const createUser = useCallback(async (clerkId: string, email: string) => {
    if (!clerkId || !email) return;

    const rawBaseUrl = process.env.EXPO_PUBLIC_SERVER;
    if (!rawBaseUrl) {
      console.warn("EXPO_PUBLIC_SERVER is not defined. Skipping create-user call.");
      return;
    }

    const baseUrl = rawBaseUrl.replace(/\/$/, "");
    const url = `${baseUrl}/public/create-user`;

    try {
      setIsLoading(true);

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clerkId, email }),
      });

      const contentType = response.headers.get("content-type") || "";
      const payload = contentType.includes("application/json") ? await response.json() : await response.text();

      console.log("create-user response", response.status, payload);

      if (response.status < 200 || response.status >= 300) {
        throw new Error(`Create-user failed with status ${response.status}`);
      }
      return payload;
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { createUser, error, isLoading };
};
