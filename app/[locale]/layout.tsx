import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "../../styles/globals.css";

export const metadata: Metadata = {
  title: "Zakaria Boubkeraoui | Digital Marketer & Content Creator",
  description:
    "Junior Digital Marketer and Content Creator passionate about visual storytelling, video editing, and creative content.",
  keywords: ["digital marketing", "content creator", "video editing", "Canva", "social media"],
  openGraph: {
    title: "Zakaria Boubkeraoui | Digital Marketer & Content Creator",
    description: "Passionate about visual storytelling, video editing, and creative content.",
    type: "website",
  },
};

const locales = ["en", "fr", "ar"];

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale)) notFound();

  const messages = await getMessages();
  const isRTL = locale === "ar";

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
