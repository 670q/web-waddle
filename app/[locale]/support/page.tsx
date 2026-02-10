import { getTranslations } from 'next-intl/server';
import { Mail, MessageCircle } from 'lucide-react';
import { Link } from '@/src/navigation';

export default async function Support({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Support' });

    return (
        <div className="container mx-auto px-6 py-12 md:py-20 max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('title')}</h1>
            <p className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto">
                {t('subhead')}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                        <Mail className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">{t('emailTitle')}</h2>
                    <p className="text-muted-foreground mb-8">
                        {t('emailDesc')}
                    </p>
                    <Link
                        href="mailto:codepulse2000@gmail.com"
                        className="inline-block bg-white text-black font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                        codepulse2000@gmail.com
                    </Link>
                </div>

                <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
                        <MessageCircle className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">{t('communityTitle')}</h2>
                    <p className="text-muted-foreground mb-8">
                        {t('communityDesc')}
                    </p>
                    <Link
                        href="#"
                        className="inline-block bg-white/10 text-white font-semibold px-8 py-3 rounded-xl border border-white/10 hover:bg-white/20 transition-colors"
                    >
                        {t('discordBtn')}
                    </Link>
                </div>
            </div>
        </div>
    );
}
