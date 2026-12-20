import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

export const metadata = {
  title: "Raditya Revanto — Software Engineer",
  description:
    "Web and mobile projects by Raditya Revanto, software engineer working with Next.js and Flutter.",
  icons: { icon: "/rr.svg" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
