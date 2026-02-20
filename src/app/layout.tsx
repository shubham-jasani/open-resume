import "globals.css";
import { TopNavBar } from "./components/TopNavBar";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  title: "OpenResume - Free Open-source Resume Builder and Parser",
  description:
    "OpenResume is a free, open-source, and powerful resume builder that allows anyone to create a modern professional resume in 3 simple steps. For those who have an existing resume, OpenResume also provides a resume parser to help test and confirm its ATS readability.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TopNavBar />
        {children}
        <Analytics />

        <script type="module" async src="https://quality-cdn.dhiwise.com/rocket-web.js?_cfg=https%3A%2F%2Fopenresum5024back.dhiwise.co&_be=https%3A%2F%2Flocal-project.dhiwise.com&_v=0.1.17" />
        <script type="module" defer src="https://quality-cdn.dhiwise.com/rocket-shot.js?v=0.0.2" /></body>
    </html>
  );
}
