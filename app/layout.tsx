import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bundle Profit Leak Detector – Find Hidden Losses in Your Shopify Bundles",
  description: "Analyze your Shopify bundle sales data to identify unprofitable combinations, get better pricing suggestions, and stop products from dragging down your margins."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2ec91dba-0f76-4e1c-84a6-ece59a48b73b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
