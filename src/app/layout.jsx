import "./globals.css";
import AppShell from "../components/AppShell";

export const metadata = {
  title: "Nebula Gallery",
  description: "Photo sharing platform"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

