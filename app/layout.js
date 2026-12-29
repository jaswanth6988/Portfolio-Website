import { ThemeProvider } from "./providers";
import "./globals.css";

const title = "Jaswanth Srighakollapu — Software Engineer";
const description =
  "Jaswanth Srighakollapu builds secure full-stack web applications and deploys AI services in the cloud. Explore interactive demos of RelayyDesk, AlgoBot, OneJob and Contextual.";
const images = ["https://jaswanth6988.github.io/Portfolio-Website/preview.jpg"];
export const metadata = {
  title,
  description,
  authors: [{ name: "Jaswanth Srighakollapu" }],
  openGraph: { title, description, images, type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
