import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Inter } from "next/font/google";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getMessages({ locale });
    // @ts-ignore
    const heroT = t.Hero;

    return {
        // @ts-ignore
        title: locale === 'ar' ? 'وادل - ابنِ عادات تدوم' : 'Waddle - Build Habits That Stick',
        // @ts-ignore
        description: heroT.subhead,
        openGraph: {
            title: locale === 'ar' ? 'وادل - ابنِ عادات تدوم' : 'Waddle - Build Habits That Stick',
            description: locale === 'ar' ? 'تطبيق وادل يساعدك على بناء عادات إيجابية من خلال تحدي الـ 21 يوماً. حمل التطبيق وابدأ رحلتك نحو التغيير.' : 'Waddle helps you build positive habits with our 21-day challenge. Download the app and start your journey towards change.',
            url: 'https://waddle.app',
            siteName: 'Waddle',
            images: [
                {
                    url: '/assets/logo.png',
                    width: 800,
                    height: 600,
                    alt: 'Waddle Logo',
                },
            ],
            locale: locale,
            type: 'website',
        },
        icons: {
            icon: '/favicon.ico',
        },
    };
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    // Providing all messages to the client
    // side is the easiest way to get started
    const { locale } = await params;
    const messages = await getMessages();

    const isRtl = locale === 'ar';

    return (
        <html lang={locale} dir={isRtl ? 'rtl' : 'ltr'}>
            <body className={inter.className}>
                <NextIntlClientProvider messages={messages}>
                    <div className={isRtl ? 'font-arabic' : 'font-sans'}>
                        <Navbar />
                        <main className="min-h-screen pt-20">
                            {children}
                        </main>
                        <Footer />
                    </div>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
