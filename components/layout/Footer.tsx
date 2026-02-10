import { Link } from '@/src/navigation';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const Footer = () => {
    const t = useTranslations('Footer');

    return (
        <footer className="border-t border-white/10 bg-black/20 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-30" />

            <div className="container mx-auto px-6 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="relative w-8 h-8">
                                <Image src="/assets/logo.png" alt="Waddle Logo" fill className="object-contain rounded-lg" />
                            </div>
                            <span className="text-xl font-bold text-white">Waddle</span>
                        </Link>
                        <p className="text-muted-foreground max-w-sm">
                            {t('description')}
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">{t('product')}</h3>
                        <ul className="space-y-3">
                            <li><Link href="#features" className="text-muted-foreground hover:text-primary transition-colors">{t('features', { default: 'Features' }) || 'Features'}</Link></li>
                            <li><Link href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors">{t('howItWorks', { default: 'How it Works' }) || 'How it Works'}</Link></li>
                            <li><Link href="#download" className="text-muted-foreground hover:text-primary transition-colors">{t('download', { default: 'Download' }) || 'Download'}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">{t('legal')}</h3>
                        <ul className="space-y-3">
                            <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">{t('privacy')}</Link></li>
                            <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">{t('terms')}</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Waddle. {t('rights')}
                    </p>
                    <div className="flex items-center gap-4">
                        {/* Social icons can be added here */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
