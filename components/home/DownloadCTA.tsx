'use client';

import { motion } from 'framer-motion';
import { Link } from '@/src/navigation';
import { Apple, Play } from 'lucide-react';
import { useTranslations } from 'next-intl';

const DownloadCTA = () => {
    const t = useTranslations('DownloadCTA');

    return (
        <section id="download" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5" />

            <div className="container px-6 mx-auto relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-[3rem] p-12 md:p-24 backdrop-blur-md relative overflow-hidden"
                >
                    {/* Background glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[100px] pointer-events-none" />

                    <h2 className="text-4xl md:text-6xl font-bold mb-6">
                        {t('headlinePrefix')} <br />
                        <span className="text-primary">{t('headlineSuffix')}</span>
                    </h2>

                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                        {t('subhead')}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="https://apps.apple.com"
                            className="bg-white text-black hover:bg-white/90 transition-colors px-8 py-4 rounded-xl flex items-center gap-3 font-semibold text-lg"
                        >
                            <Apple className="w-6 h-6" />
                            <div className="text-start">
                                <div className="text-xs font-normal opacity-80 leading-none">{t('appStore')}</div>
                                <div>App Store</div>
                            </div>
                        </Link>

                        <Link
                            href="https://play.google.com"
                            className="bg-white/10 text-white hover:bg-white/20 border border-white/10 transition-colors px-8 py-4 rounded-xl flex items-center gap-3 font-semibold text-lg"
                        >
                            <Play className="w-6 h-6 fill-current" />
                            <div className="text-start">
                                <div className="text-xs font-normal opacity-80 leading-none">{t('googlePlay')}</div>
                                <div>Google Play</div>
                            </div>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DownloadCTA;
