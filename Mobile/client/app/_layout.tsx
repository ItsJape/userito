import { CartProvider } from "@/context/CartContext";
import { Stack } from "expo-router";
import "react-native-reanimated";
import "./global.css";

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Layout folder screen */}
        <Stack.Screen name="buyer/(tabs)" />

        {/* Dynamic product */}
        <Stack.Screen name="products/[id]" />

        {/* Checkout page */}
        <Stack.Screen name="checkout" />
      </Stack>
    </CartProvider>
  );
}