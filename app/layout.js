import "./globals.css";

export const metadata = {
  title: "Prabhas Shrestha — Full-Stack Developer & UI/UX Designer",
  description: "Portfolio of Prabhas Shrestha, full-stack web developer and UI/UX designer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bp-white">{children}</body>
    </html>
  );
}