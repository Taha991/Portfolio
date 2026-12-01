import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Taha Mohamed | Senior Software Engineer",
  description:
    "Taha Mohamed, Senior Software Engineer in Cairo, Egypt. .NET, C#, Azure and Kubernetes; secure APIs and AI integrations (MCP).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
