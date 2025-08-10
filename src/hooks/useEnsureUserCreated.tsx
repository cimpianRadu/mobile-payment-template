import { useEffect, useRef } from "react";
import { useUser } from "@clerk/clerk-expo";
import { useCreateUser } from "./useCreateUser";
import { userCreationCache } from "../utils/tokenStorage";

/**
 * Custom hook that ensures a user is created in the backend when they sign in.
 * Uses secure storage to prevent duplicate API calls.
 * Much cleaner than the UserBootstrapper component approach.
 */
export const useEnsureUserCreated = () => {
  const { user, isLoaded } = useUser();
  const { createUser } = useCreateUser();
  const processingRef = useRef<string | null>(null);

  useEffect(() => {
    const ensureUserExists = async () => {
      // Wait for Clerk to load and user to be available
      if (!isLoaded || !user) return;

      const clerkId = user.id;
      const email = user.emailAddresses[0]?.emailAddress;

      if (!clerkId || !email) return;

      // Prevent concurrent calls for the same user
      if (processingRef.current === clerkId) return;

      try {
        // Check if user was already processed (stored in secure storage)
        const alreadyCreated = await userCreationCache.isUserCreated(clerkId);
        if (alreadyCreated) {
          console.log(`User ${clerkId} already exists in backend, skipping create-user call`);
          return;
        }

        // Lock to prevent race conditions
        processingRef.current = clerkId;

        console.log(`Creating user in backend: ${clerkId} (${email})`);
        await createUser(clerkId, email);

        // Mark as created only after successful API call
        await userCreationCache.markUserCreated(clerkId);
        console.log(`User ${clerkId} successfully created and cached`);
      } catch (error) {
        console.error("Failed to create user in backend:", error);
        // Don't mark as created if API call failed, so it can retry later
      } finally {
        processingRef.current = null;
      }
    };

    ensureUserExists();
  }, [isLoaded, user?.id, user?.emailAddresses[0]?.emailAddress, createUser]);

  return {
    // Expose a function to manually clear the cache if needed (for testing/debugging)
    clearUserCache: async (userId: string) => {
      await userCreationCache.clearUserCreated(userId);
    },
  };
};
