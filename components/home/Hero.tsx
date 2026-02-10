'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from '@/src/navigation';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

const Hero = () => {
    const t = useTranslations('Hero');

    return (
        <section className="relative overflow-hidden pt-12 pb-24 lg:pt-32 lg:pb-40">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-20 pointer-events-none">
                <div className="absolute top-20 left-10 w-96 h-96 bg-primary rounded-full blur-[128px]" />
                <div className="absolute top-40 right-10 w-96 h-96 bg-accent rounded-full blur-[128px]" />
            </div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 text-center lg:text-start"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm mb-8 backdrop-blur-sm">
                            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-400 font-medium">{t('badge')}</span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                            {t('headlinePrefix')} <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-orange-400 to-accent animate-gradient-x">{t('headlineSuffix')}</span>
                        </h1>

                        <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            {t('subhead')}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                            <Button size="lg" variant="premium" className="w-full sm:w-auto text-lg h-14 px-8 group" asChild>
                                <Link href="#download">
                                    {t('ctaPrimary')}
                                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 border-white/10 hover:bg-white/5" asChild>
                                <Link href="#how-it-works">{t('ctaSecondary')}</Link>
                            </Button>
                        </div>

                        <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-primary w-4 h-4" />
                                <span>{t('noCreditCard')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-primary w-4 h-4" />
                                <span>{t('freeToStart')}</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Visual Content (Mascot) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 relative w-full aspect-square max-w-[500px] lg:max-w-[600px]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-[64px] animate-pulse-slow" />

                        {/* Floating Cards (Decorative) */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute z-20 top-10 right-0 lg:-right-10 bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl w-48"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-sm font-semibold">{t('streakSaved')}</div>
                                    <div className="text-xs text-muted-foreground">{t('daysStrong')}</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute z-20 bottom-20 -left-4 lg:-left-10 bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl w-48"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-xl">🔥</div>
                                <div>
                                    <div className="text-sm font-semibold">{t('newRecord')}</div>
                                    <div className="text-xs text-muted-foreground">{t('youreOnFire')}</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Mascot Image */}
                        <motion.div
                            animate={{ rotate: [0, 5, 0, -5, 0] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-10 w-full h-full"
                        >
                            <Image
                                src="/assets/mascot/a1.png"
                                alt="Waddle Mascot"
                                fill
                                className="object-contain drop-shadow-2xl"
                                priority
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
