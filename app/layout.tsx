import "./globals.css";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { AuthProvider } from "@/context/AuthContext";
import OnboardingGate from "@/components/OnboardingGate";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <AuthProvider>
          <Navbar />

          <div className="flex">
            <Sidebar />

            <main className="flex-1 p-8">
              <OnboardingGate>{children}</OnboardingGate>
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}