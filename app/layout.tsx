import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zakaria Boubkeraoui Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
