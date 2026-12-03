import "../polyfills";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
        {/* ScrollView のない画面は、iOS 26 以降の透過ヘッダーの下に内容が潜らないよう不透明にする */}
        <Stack.Screen
          name="l3-service"
          options={{ title: "L3 Service", headerTransparent: false }}
        />
        <Stack.Screen name="callback" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
