import { ClerkProvider } from "@clerk/clerk-expo";
import Constants from "expo-constants";
import { tokenCache } from "../utils/tokenStorage";
import * as WebBrowser from "expo-web-browser";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const publishableKey = Constants.expoConfig?.extra?.clerkPublishableKey;

  if (!publishableKey) {
    throw new Error("Missing Clerk Publishable Key");
  }

  return (
    <ClerkProvider
      publishableKey={publishableKey}
      tokenCache={tokenCache}
      webBrowserRedirectCallback={(redirectUrl) => {
        WebBrowser.openAuthSessionAsync(redirectUrl);
      }}
    >
      {children}
    </ClerkProvider>
  );
};