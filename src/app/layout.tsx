import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "sonner";
export const metadata: Metadata = { title: "Kindora — Together We Make a Difference", description: "Discover and join community service events near you." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en" suppressHydrationWarning><body><Providers>{children}<Toaster richColors position="top-right" /></Providers></body></html>;
}
