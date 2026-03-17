"use client";
import "./globals.css";
import { Providers } from "./providers";
import { useAuthInit } from "@/hooks/useAuthInit";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function InitAuth({ children }: { children: React.ReactNode }) {
  useAuthInit();
  return <>{children}</>;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <InitAuth>{children}</InitAuth>
          <ToastContainer position="top-right" />
        </Providers>
      </body>
    </html>
  );
}
