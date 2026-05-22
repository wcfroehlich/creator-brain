import "./globals.css";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />

        <div className="flex">
          <Sidebar />

          <main className="flex-1 p-8">
            <AuthProvider>
              {children}
            </AuthProvider>
          </main>
        </div>
      </body>
    </html>
  );
}