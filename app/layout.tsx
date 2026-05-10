import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HashtagIQ – Track Which Hashtags Drive Real Engagement",
  description: "Analyze your Instagram posts to correlate hashtag usage with engagement metrics. Find out which hashtags actually grow your account."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e9020b56-6d81-4eed-9172-5a17d1e7c36b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
