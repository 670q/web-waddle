'use client';

import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, BrainCircuit, Trophy, Target, Zap } from 'lucide-react';
import { useTranslations } from 'next-intl';

const Features = () => {
    const t = useTranslations('Features');

    const features = [
        {
            icon: Target,
            title: t('items.challenge.title'),
            description: t('items.challenge.description')
        },
        {
            icon: BrainCircuit,
            title: t('items.ai.title'),
            description: t('items.ai.description')
        },
        {
            icon: ShieldCheck,
            title: t('items.valid.title'),
            description: t('items.valid.description')
        },
        {
            icon: TrendingUp,
            title: t('items.analytics.title'),
            description: t('items.analytics.description')
        },
        {
            icon: Trophy,
            title: t('items.rewards.title'),
            description: t('items.rewards.description')
        },
        {
            icon: Zap,
            title: t('items.motivation.title'),
            description: t('items.motivation.description')
        }
    ];

    return (
        <section id="features" className="py-24 relative bg-black/20">
            <div className="container px-6 mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        {t('headingPrefix')} <span className="text-primary">Waddle</span>?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-muted-foreground text-lg"
                    >
                        {t('subhead')}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                <feature.icon className="w-7 h-7 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
