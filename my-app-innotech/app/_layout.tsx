import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ComplaintProvider } from "@/contexts/ComplaintContext";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerBackTitle: "Back" }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="raiser-dashboard" options={{ headerShown: false }} />
      <Stack.Screen name="solver-dashboard" options={{ headerShown: false }} />
      <Stack.Screen name="raise-complaint" options={{ headerShown: false }} />
      <Stack.Screen name="complaint-success" options={{ headerShown: false }} />
      <Stack.Screen name="complaint-detail" options={{ headerShown: false }} />
      <Stack.Screen name="raiser-profile" options={{ headerShown: false }} />
      <Stack.Screen name="edit-raiser-profile" options={{ headerShown: false }} />
      <Stack.Screen name="solver-profile" options={{ headerShown: false }} />
      <Stack.Screen name="edit-solver-profile" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ComplaintProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <RootLayoutNav />
        </GestureHandlerRootView>
      </ComplaintProvider>
    </QueryClientProvider>
  );
}
