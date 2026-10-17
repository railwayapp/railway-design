import type { Metadata } from "next";

// Keep the real homepage out of search results; it's only reachable by direct link.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
