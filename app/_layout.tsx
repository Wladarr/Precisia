import { Stack } from "expo-router";
import { useEffect } from "react";
import { initDB } from "../utils/database";

export default function RootLayout() {
  useEffect(() => {
    initDB();
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
