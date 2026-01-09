import AuthGuard from "@/components/providers/AuthGuard";
import "./globals.css";
import Providers from "@/components/providers/Providers";

export const metadata = {
  title: "My Shop",
  description: "E-commerce platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <Providers>
          <AuthGuard>{children}</AuthGuard>
        </Providers>
      </body>
    </html>
  );
}
