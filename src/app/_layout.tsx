import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";

import { DMSerifDisplay_400Regular } from "@expo-google-fonts/dm-serif-display";
import { Lora_600SemiBold } from "@expo-google-fonts/lora";
import { QuizSessionProvider } from "@/features/quiz/context/quiz-session-context";

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

import "../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    DMSerifDisplay_400Regular,
    Lora_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  // console.log("PetFit fonts:", {
  //   fontsLoaded,
  //   fontError,
  // });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      <QuizSessionProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </QuizSessionProvider>
    </>
  );
}
