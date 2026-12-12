import "./globals.css";

export const metadata = {
  title: "S Deekshitha | Portfolio",
  description: "Portfolio of S Deekshitha, CSE (Data Science) student at GCEM."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
