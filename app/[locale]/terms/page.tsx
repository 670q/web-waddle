import { getTranslations } from 'next-intl/server';

export default async function Terms({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Terms' });

    const isAr = locale === 'ar';

    return (
        <div className="container mx-auto px-6 py-12 md:py-20 max-w-4xl">
            <h1 className="text-4xl font-bold mb-8">{t('title')}</h1>
            <div className="prose prose-invert prose-lg max-w-none">

                <p className="text-muted-foreground mb-8">{t('lastUpdated')}: {new Date().toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}</p>

                {isAr ? (
                    // Arabic Content
                    <>
                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">1. الموافقة على الشروط</h2>
                            <p>
                                من خلال الوصول إلى وادل أو استخدامه، فإنك توافق على الالتزام بشروط الخدمة هذه. إذا كنت لا توافق على أي جزء من الشروط، فلا يجوز لك الوصول إلى الخدمة.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">2. الملكية الفكرية</h2>
                            <p>
                                تعتبر الخدمة ومحتواها الأصلي وميزاتها ووظائفها وستظل ملكية حصرية لشركة وادل ومرخصيها. الخدمة محمية بموجب حقوق النشر والعلامات التجارية والقوانين الأخرى.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">3. حسابات المستخدمين</h2>
                            <p>
                                عند إنشاء حساب معنا، يجب عليك تزويدنا بمعلومات دقيقة وكاملة وحديثة في جميع الأوقات. يشكل عدم القيام بذلك خرقاً للشروط، مما قد يؤدي إلى الإنهاء الفوري لحسابك على خدمتنا.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">4. الإنهاء</h2>
                            <p>
                                يجوز لنا إنهاء أو تعليق حسابك على الفور، دون إشعار مسبق أو مسؤولية، لأي سبب كان، بما في ذلك على سبيل المثال لا الحصر إذا انتهكت الشروط.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">5. حدود المسؤولية</h2>
                            <p>
                                لا تتحمل وادل ولا مديروها أو موظفوها أو شركاؤها أو وكلاؤها أو موردوها أو الشركات التابعة لها بأي حال من الأحوال المسؤولية عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية، بما في ذلك على سبيل المثال لا الحصر، خسارة الأرباح أو البيانات أو الاستخدام أو الشهرة أو الخسائر غير الملموسة الأخرى، الناتجة عن وصولك إلى الخدمة أو استخدامها أو عدم قدرتك على الوصول إليها أو استخدامها.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-white">6. التغييرات</h2>
                            <p>
                                نحتفظ بالحق، وفقاً لتقديرنا الخاص، في تعديل أو استبدال هذه الشروط في أي وقت. إذا كانت المراجعة جوهرية، فسنحاول تقديم إشعار قبل 30 يوماً على الأقل قبل سريان أي شروط جديدة. سيتم تحديد ما يشكل تغييراً جوهرياً وفقاً لتقديرنا الخاص.
                            </p>
                        </section>
                    </>
                ) : (
                    // English Content
                    <>
                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">1. Agreement to Terms</h2>
                            <p>
                                By accessing or using Waddle, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">2. Intellectual Property</h2>
                            <p>
                                The Service and its original content, features, and functionality are and will remain the exclusive property of Waddle and its licensors. The Service is protected by copyright, trademark, and other laws.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">3. User Accounts</h2>
                            <p>
                                When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">4. Termination</h2>
                            <p>
                                We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">5. Limitation of Liability</h2>
                            <p>
                                In no event shall Waddle, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-white">6. Changes</h2>
                            <p>
                                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                            </p>
                        </section>
                    </>
                )}
            </div>
        </div>
    );
}
