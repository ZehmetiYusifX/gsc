import "./globals.css";

export const metadata = {
  title: "Gabala Shooting Club",
  description: "Luxury scrollytelling landing page for Gabala Shooting Club.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  );
}
