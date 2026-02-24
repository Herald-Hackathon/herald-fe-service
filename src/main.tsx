import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { WagmiProvider } from "wagmi";
import App from "./App.tsx";
import "./index.css";
import { queryClient } from "./lib/queryClient";
import { initAppKit, wagmiConfig } from "./lib/appkit";

async function bootstrap() {
  try {
    await initAppKit();
  } catch (error) {
    console.error("Failed to initialize AppKit:", error);
  }

  createRoot(document.getElementById("root")!).render(
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <StrictMode>
            <App />
          </StrictMode>
        </BrowserRouter>
      </QueryClientProvider>
    </WagmiProvider>,
  );
}

bootstrap();
