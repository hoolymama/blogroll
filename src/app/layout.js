import "./globals.css";

export const metadata = {
  title: "Blogroll",
  description: "Portfolio template for artists",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
