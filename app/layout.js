import "./globals.css";
import { AuthProvider } from "./Providers";

export const metadata = {
  title: "The Mortals Website",
  description: "Mortals news website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
