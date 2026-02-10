import { getTranslations } from 'next-intl/server';

export default async function Privacy({
    params
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Privacy' });

    const isAr = locale === 'ar';

    return (
        <div className="container mx-auto px-6 py-12 md:py-20 max-w-4xl" dir={isAr ? 'rtl' : 'ltr'}>
            <h1 className="text-4xl font-bold mb-8">{t('title')}</h1>
            <div className="prose prose-invert prose-lg max-w-none">

                <p className="text-muted-foreground mb-8">{t('lastUpdated')}: {new Date().toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}</p>

                {isAr ? (
                    // Arabic Content
                    <>
                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">1. مقدمة</h2>
                            <p>
                                تلتزم وادل ("نحن" أو "نا" أو "الخاص بنا") بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمع واستخدام والإفصاح عن وحماية معلوماتك عند زيارة موقعنا الإلكتروني أو استخدام تطبيق الهاتف المحمول الخاص بنا ("التطبيق").
                            </p>
                            <p className="mt-4">
                                نحن نأخذ خصوصيتك على محمل الجد. تم تصميم هذه السياسة لتتوافق مع متطلبات متجر التطبيقات (App Store) وقوانين حماية البيانات المعمول بها. باستخدامك للتطبيق، فإنك توافق على جمع واستخدام المعلومات وفقاً لهذه السياسة.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">2. المعلومات التي نجمعها</h2>
                            <p>قد نجمع معلومات عنك بطرق متنوعة. تعتمد المعلومات التي نجمعها عبر التطبيق على المحتوى والمواد التي تستخدمها، وتشمل:</p>

                            <h3 className="text-xl font-semibold mt-4 mb-2 text-white/90">أ. البيانات الشخصية</h3>
                            <ul className="list-disc list-inside space-y-2">
                                <li><strong>معلومات الحساب:</strong> عند التسجيل، قد نجمع اسمك، وعنوان بريدك الإلكتروني، وكلمة المرور (مشفرة)، وصورة الملف الشخصي.</li>
                                <li><strong>بيانات المصادقة:</strong> إذا قمت بالتسجيل باستخدام خدمات طرف ثالث (مثل Google أو Apple)، فإننا نجمع المعلومات اللازمة للمصادقة وتحديث حسابك.</li>
                            </ul>

                            <h3 className="text-xl font-semibold mt-4 mb-2 text-white/90">ب. البيانات المشتقة وتتبع النشاط</h3>
                            <ul className="list-disc list-inside space-y-2">
                                <li><strong>بيانات الاستخدام:</strong> نقوم بجمع معلومات حول كيفية استخدامك للتطبيق، مثل العادات التي تنشئها، وتفاعلك مع التحديات، وسجلات التقدم.</li>
                                <li><strong>بيانات الجهاز:</strong> قد نجمع معلومات عن جهازك المحمول، مثل معرف الجهاز (Device ID)، ونوع الجهاز، ونظام التشغيل، وعنوان IP، لأغراض الأمان والتحليلات وتحسين الخدمة.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">3. كيف نستخدم معلوماتك</h2>
                            <p>نستخدم المعلومات التي نجمعها منك للأغراض التالية:</p>
                            <ul className="list-disc list-inside space-y-2 mt-2">
                                <li><strong>تقديم الخدمة:</strong> إنشاء وإدارة حسابك، وتتبع تقدمك في العادات، وتقديم الملاحظات والتحليلات.</li>
                                <li><strong>التحسين والتطوير:</strong> فهم كيفية استخدام المستخدمين للتطبيق لتحسين واجهة المستخدم والميزات.</li>
                                <li><strong>التواصل:</strong> إرسال تحديثات إدارية، تأكيدات، وإشعارات فنية وأمنية.</li>
                                <li><strong>الأمان:</strong> مراقبة ومنع السرقة، والمضايقات، والأنشطة غير القانونية الأخرى.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">4. الإفصاح عن معلوماتك</h2>
                            <p>قد نشارك المعلومات التي جمعناها عنك في حالات معينة:</p>
                            <ul className="list-disc list-inside space-y-2 mt-2">
                                <li><strong>بموجب القانون أو لحماية الحقوق:</strong> إذا اعتقدنا أن الإفراج عن المعلومات ضروري للاستجابة لإجراءات قانونية، أو للتحقيق في انتهاكات محتملة لسياساتنا، أو لحماية حقوق الآخرين وممتلكاتهم وسلامتهم.</li>
                                <li><strong>مزويدو الخدمات:</strong> قد نشارك معلوماتك مع أطراف ثالثة تؤدي خدمات لنا أو بالنيابة عنا، مثل استضافة البيانات (مثل Supabase)، وتحليل البيانات، وخدمة العملاء. هؤلاء الأطراف ملزمون بحماية بياناتك.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">5. أمن البيانات</h2>
                            <p>
                                نستخدم إجراءات أمنية إدارية وفنية ومادية للمساعدة في حماية معلوماتك الشخصية. ومع ذلك، يرجى تذكر أنه لا يوجد نظام آمن بنسبة 100%. نبذل قصارى جهدنا لحماية بياناتك، لكن لا يمكننا ضمان أمنها المطلق.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">6. سياسة الأطفال</h2>
                            <p>
                                نحن لا نطلب معلومات من الأطفال الذين تقل أعمارهم عن 13 عاماً ولا نسوق لهم عن قصد. إذا علمنا أننا جمعنا معلومات شخصية من طفل يقل عمره عن 13 عاماً دون التحقق من موافقة الوالدين، فسنقوم بحذف تلك المعلومات في أسرع وقت ممكن.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">7. حقوقك في البيانات (حذف الحساب)</h2>
                            <p>
                                لديك الحق في الوصول إلى معلوماتك الشخصية وتصحيحها وحذفها. يمكنك طلب حذف حسابك وبياناتك بالكامل من داخل إعدادات التطبيق أو عن طريق الاتصال بنا. عند طلب الحذف، سنقوم بإزالة بياناتك الشخصية من أنظمتنا النشطة، باستثناء ما هو مطلوب للاحتفاظ به بموجب القانون.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">8. اتصل بنا</h2>
                            <p>
                                إذا كانت لديك أسئلة أو تعليقات حول سياسة الخصوصية هذه، يرجى الاتصال بنا على: <br />
                                <a href="mailto:codepulse2000@gmail.com" className="text-primary hover:underline">codepulse2000@gmail.com</a>
                            </p>
                        </section>
                    </>
                ) : (
                    // English Content
                    <>
                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">1. Introduction</h2>
                            <p>
                                Waddle ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our mobile application (the "App").
                            </p>
                            <p className="mt-4">
                                We take your privacy seriously. This policy is designed to comply with App Store requirements and applicable data protection laws. By using the App, you consent to the data practices described in this policy.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">2. Information We Collect</h2>
                            <p>We may collect information about you in a variety of ways. The information we may collect via the App depends on the content and materials you use, and includes:</p>

                            <h3 className="text-xl font-semibold mt-4 mb-2 text-white/90">A. Personal Data</h3>
                            <ul className="list-disc list-inside space-y-2">
                                <li><strong>Account Information:</strong> When you register, we may collect your name, email address, password (encrypted), and profile image.</li>
                                <li><strong>Authentication Data:</strong> If you sign up using third-party services (like Google or Apple), we collect necessary information to authenticate and update your account.</li>
                            </ul>

                            <h3 className="text-xl font-semibold mt-4 mb-2 text-white/90">B. Derivative Data & Activity Tracking</h3>
                            <ul className="list-disc list-inside space-y-2">
                                <li><strong>Usage Data:</strong> We collect information about how you use the App, such as the habits you create, your interaction with challenges, and progress logs.</li>
                                <li><strong>Device Data:</strong> We may collect information about your mobile device, such as device ID, model, manufacturer, operating system, and IP address, for security, analytics, and service improvement purposes.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">3. How We Use Your Information</h2>
                            <p>We use the information we collect from you for the following purposes:</p>
                            <ul className="list-disc list-inside space-y-2 mt-2">
                                <li><strong>Service Provision:</strong> To create and manage your account, track your habit progress, and provide feedback and analytics.</li>
                                <li><strong>Improvement & Development:</strong> To understand how users use the App to improve the user interface and features.</li>
                                <li><strong>Communication:</strong> To send administrative updates, confirmations, and technical/security notices.</li>
                                <li><strong>Security:</strong> To monitor and prevent theft, harassment, and other illegal activities.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">4. Disclosure of Your Information</h2>
                            <p>We may share information we have collected about you in certain situations:</p>
                            <ul className="list-disc list-inside space-y-2 mt-2">
                                <li><strong>By Law or to Protect Rights:</strong> If we believe the release of information is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others.</li>
                                <li><strong>Service Providers:</strong> We may share your information with third parties that perform services for us or on our behalf, such as data hosting (e.g., Supabase), data analysis, and customer service. These parties are obligated to protect your data.</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">5. Data Security</h2>
                            <p>
                                We use administrative, technical, and physical security measures to help protect your personal information. However, please remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">6. Policy for Children</h2>
                            <p>
                                We do not knowingly solicit information from or market to children under the age of 13. If we learn that we have collected personal information from a child under age 13 without verification of parental consent, we will delete that information as quickly as possible.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">7. Your Data Rights (Account Deletion)</h2>
                            <p>
                                You have the right to access, correct, and delete your personal information. You can request the full deletion of your account and data directly within the App settings or by contacting us. Upon deletion request, we will remove your personal data from our active systems, except where retention is required by law.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4 text-white">8. Contact Us</h2>
                            <p>
                                If you have questions or comments about this Privacy Policy, please contact us at: <br />
                                <a href="mailto:codepulse2000@gmail.com" className="text-primary hover:underline">codepulse2000@gmail.com</a>
                            </p>
                        </section>
                    </>
                )}
            </div>
        </div>
    );
}
