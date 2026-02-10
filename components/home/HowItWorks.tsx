'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const HowItWorks = () => {
    const t = useTranslations('HowItWorks');

    const steps = [
        {
            number: "01",
            title: t('steps.one.title'),
            description: t('steps.one.description')
        },
        {
            number: "02",
            title: t('steps.two.title'),
            description: t('steps.two.description')
        },
        {
            number: "03",
            title: t('steps.three.title'),
            description: t('steps.three.description')
        }
    ];

    return (
        <section id="how-it-works" className="py-24 relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[128px] pointer-events-none" />

            <div className="container px-6 mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left content */}
                    <div className="flex-1">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold mb-6"
                        >
                            {t('headingPrefix')} <br />
                            <span className="text-primary">{t('headingSuffix')}</span>
                        </motion.h2>

                        <div className="space-y-8 mt-12">
                            {steps.map((step, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    className="flex gap-6"
                                >
                                    <div className="text-5xl font-bold text-white/5 font-mono">
                                        {step.number}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                        <p className="text-muted-foreground">{step.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Image/Mockup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex-1 relative"
                    >
                        <div className="relative w-full aspect-square max-w-md mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse" />
                            {/* Using another mascot image as placeholder for app screen or lifestyle image */}
                            <Image
                                src="/assets/mascot/a2.png"
                                alt="How it works"
                                fill
                                className="object-contain drop-shadow-2xl relative z-10 hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
