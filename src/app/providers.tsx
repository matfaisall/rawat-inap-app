"use client";

import { Provider } from "react-redux";
import { store } from "@/store";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

export function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>{children}</Provider>;
    </QueryClientProvider>
  );
}
