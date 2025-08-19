import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthProvider } from "./src/providers/AuthProvider";
import { StyleSheet, View, StatusBar } from "react-native";
import { useAuth } from "@clerk/clerk-expo";
import { SignIn } from "./src/screens/SignIn";
import { SignUp } from "./src/screens/SignUp";
import { Home } from "./src/screens/Home";
import { PublicData } from "./src/screens/PublicData";
import { ProtectedData } from "./src/screens/ProtectedData/ProtectedData";
import { LoadingSpinner } from "./src/components";
import { colors } from "./src/theme";

const Stack = createNativeStackNavigator();

function AppContent() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner text="Loading..." />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background.primary,
          },
          headerTintColor: colors.text.primary,
          headerTitleStyle: {
            fontWeight: "600",
          },
          headerShadowVisible: true,
        }}
      >
        {!isSignedIn ? (
          <>
            <Stack.Screen
              name="SignIn"
              component={SignIn}
              options={{
                title: "Sign In",
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="SignUp"
              component={SignUp}
              options={{
                title: "Create Account",
                headerShown: false,
              }}
            />
            <Stack.Screen name="PublicData" component={PublicData} options={{ title: "Public Data" }} />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={Home}
              options={{
                title: "Dashboard",
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="ProtectedData"
              component={ProtectedData}
              options={{
                title: "My Data",
                headerBackTitle: "Back",
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background.primary,
    justifyContent: "center",
    alignItems: "center",
  },
});
