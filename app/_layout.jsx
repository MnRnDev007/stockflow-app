/* Navegação Principal */
import { Stack } from "expo-router";
import { StockProvider } from "../src/context/StockContext";

export default function Layout() {
  return (
    <StockProvider>
      <Stack />
    </StockProvider>
  );
}