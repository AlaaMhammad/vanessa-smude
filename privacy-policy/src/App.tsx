import { Shield } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-gray-900">Vanessa Smude</h1>
              <p className="text-xs text-gray-600">سياسة الخصوصية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white border border-gray-100 rounded-2xl p-8">
          <div className="space-y-8">
            {/* Intro */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <p className="text-sm text-purple-900 mb-2">
                <strong>آخر تحديث:</strong> 8 يناير 2026
              </p>
              <p className="text-sm text-purple-800">
                نحن في Vanessa Smude نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
              </p>
            </div>

            {/* 1. البيانات التي نجمعها */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">1. البيانات التي نجمعها</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-700 mb-2">
                    <strong>أ. البيانات الشخصية:</strong>
                  </p>
                  <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                    <li>الاسم الكامل</li>
                    <li>البريد الإلكتروني</li>
                    <li>رقم الجوال</li>
                    <li>العنوان (لتوصيل الخدمة)</li>
                    <li>الصورة الشخصية (اختياري)</li>
                  </ul>
                </div>
                
                <div>
                  <p className="text-sm text-gray-700 mb-2">
                    <strong>ب. بيانات الاستخدام:</strong>
                  </p>
                  <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                    <li>تاريخ ووقت استخدام التطبيق</li>
                    <li>الصفحات والخدمات التي تتصفحها</li>
                    <li>نوع الجهاز ونظام التشغيل</li>
                    <li>عنوان IP</li>
                  </ul>
                </div>

                <div>
                  <p className="text-sm text-gray-700 mb-2">
                    <strong>ج. بيانات الطلبات:</strong>
                  </p>
                  <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                    <li>نوع الخدمة المطلوبة</li>
                    <li>التاريخ والوقت المحدد</li>
                    <li>العنوان وتفاصيل التوصيل</li>
                    <li>المبالغ المدفوعة</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. كيفية استخدام البيانات */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">2. كيفية استخدام البيانات</h3>
              <p className="text-sm text-gray-600 mb-3">
                نستخدم المعلومات المجمعة للأغراض التالية:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تقديم وتنفيذ الخدمات المطلوبة</li>
                <li>التواصل معك بشأن طلباتك وحالتها</li>
                <li>تحسين جودة خدماتنا وتجربة المستخدم</li>
                <li>إرسال إشعارات حول الطلبات والعروض (بموافقتك)</li>
                <li>معالجة المدفوعات والفواتير</li>
                <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
                <li>حماية حقوقنا وحقوق مستخدمينا</li>
              </ul>
            </div>

            {/* 3. مشاركة المعلومات */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">3. مشاركة المعلومات</h3>
              <p className="text-sm text-gray-600 mb-3">
                <strong>لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة.</strong> قد نشارك معلوماتك فقط في الحالات التالية:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li><strong>مقدمو الخدمات المعتمدون:</strong> لتنفيذ طلبك (مثل الفنيين والمتخصصين)</li>
                <li><strong>معالجات الدفع:</strong> لإتمام المعاملات المالية بشكل آمن</li>
                <li><strong>الامتثال القانوني:</strong> عند الطلب من الجهات الحكومية المختصة</li>
                <li><strong>حماية الحقوق:</strong> لحماية حقوقنا القانونية أو سلامة المستخدمين</li>
              </ul>
            </div>

            {/* 4. مدة تخزين البيانات */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">4. مدة تخزين البيانات</h3>
              <p className="text-sm text-gray-600">
                نحتفظ بمعلوماتك الشخصية طالما كان حسابك نشطاً أو حسب الحاجة لتقديم الخدمات. يتم الاحتفاظ ببيانات الطلبات والفواتير لمدة <strong>5 سنوات</strong> للامتثال للمتطلبات الضريبية والقانونية في المملكة العربية السعودية. بعد ذلك، يتم حذف البيانات أو إخفاء هويتها بشكل آمن.
              </p>
            </div>

            {/* 5. حماية البيانات */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">5. حماية البيانات</h3>
              <p className="text-sm text-gray-600 mb-3">
                نطبق إجراءات أمنية متقدمة لحماية معلوماتك:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تشفير البيانات أثناء النقل والتخزين (SSL/TLS)</li>
                <li>أنظمة مصادقة قوية وآمنة</li>
                <li>مراقبة مستمرة للوصول غير المصرح به</li>
                <li>تحديثات أمنية منتظمة</li>
                <li>تدريب الموظفين على حماية البيانات</li>
              </ul>
            </div>

            {/* 6. حقوقك */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">6. حقوقك</h3>
              <p className="text-sm text-gray-600 mb-3">
                لديك الحقوق التالية بخصوص بياناتك الشخصية:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li><strong>حق الوصول:</strong> طلب نسخة من بياناتك الشخصية</li>
                <li><strong>حق التصحيح:</strong> تحديث أو تصحيح معلوماتك غير الدقيقة</li>
                <li><strong>حق الحذف:</strong> طلب حذف حسابك وجميع بياناتك</li>
                <li><strong>حق الاعتراض:</strong> الاعتراض على معالجة بياناتك لأغراض معينة</li>
                <li><strong>حق نقل البيانات:</strong> الحصول على بياناتك بصيغة قابلة للاستخدام</li>
                <li><strong>حق سحب الموافقة:</strong> سحب موافقتك على معالجة بياناتك في أي وقت</li>
              </ul>
              <p className="text-sm text-gray-600 mt-3">
                لممارسة أي من هذه الحقوق، يرجى التواصل معنا على البريد الإلكتروني أدناه.
              </p>
            </div>

            {/* 7. الكوكيز */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">7. الكوكيز والتقنيات المشابهة</h3>
              <p className="text-sm text-gray-600 mb-3">
                نستخدم الكوكيز (Cookies) وتقنيات تتبع مشابهة لـ:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تذكر تفضيلاتك وإعداداتك</li>
                <li>تحليل كيفية استخدامك للتطبيق</li>
                <li>تحسين أداء وسرعة التطبيق</li>
              </ul>
              <p className="text-sm text-gray-600 mt-3">
                يمكنك التحكم في الكوكيز من خلال إعدادات المتصفح أو التطبيق.
              </p>
            </div>

            {/* 8. خصوصية الأطفال */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">8. خصوصية الأطفال</h3>
              <p className="text-sm text-gray-600">
                تطبيقنا غير موجه للأطفال دون سن 18 عاماً. لا نجمع عن عمد معلومات شخصية من الأطفال. إذا علمنا أننا جمعنا بيانات من طفل، سنقوم بحذفها فوراً.
              </p>
            </div>

            {/* 9. التحديثات */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">9. التحديثات على السياسة</h3>
              <p className="text-sm text-gray-600 mb-3">
                قد نقوم بتحديث هذه السياسة من وقت لآخر لتعكس التغييرات في ممارساتنا أو المتطلبات القانونية. سنخطرك بأي تغييرات جوهرية عبر:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>إشعار داخل التطبيق</li>
                <li>البريد الإلكتروني المسجل</li>
                <li>رسالة نصية (للتغييرات المهمة)</li>
              </ul>
            </div>

            {/* 10. القانون الحاكم */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">10. القانون الحاكم</h3>
              <p className="text-sm text-gray-600">
                هذه السياسة تخضع لقوانين المملكة العربية السعودية وأنظمة حماية البيانات الشخصية المعمول بها.
              </p>
            </div>

            {/* Contact */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <span>📧</span>
                <span>للتواصل بخصوص الخصوصية</span>
              </h3>
              <div className="space-y-3 text-sm">
                <p className="text-gray-700">
                  <strong>البريد الإلكتروني:</strong>{' '}
                  <a href="mailto:privacy@vanessasmude.shop" className="text-pink-600 hover:text-pink-700 underline">
                    privacy@vanessasmude.shop
                  </a>
                </p>
                <p className="text-gray-700">
                  <strong>الهاتف:</strong>{' '}
                  <a href="tel:+966555123456" className="text-pink-600 hover:text-pink-700">
                    +966 555 123 456
                  </a>
                </p>
                <p className="text-gray-700">
                  <strong>الموقع الإلكتروني:</strong>{' '}
                  <a href="https://vanessasmude.shop/" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700 underline">
                    https://vanessasmude.shop/
                  </a>
                </p>
                <p className="text-gray-700 mt-4">
                  <strong>سياسة الخصوصية متاحة دائماً على:</strong>{' '}
                  <a href="https://vanessasmude.shop/privacy" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700 underline">
                    https://vanessasmude.shop/privacy
                  </a>
                </p>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <p className="text-sm text-purple-900">
                ⚠️ <strong>ملاحظة مهمة:</strong> هذا التطبيق غير مخصص لجمع أو تخزين معلومات شخصية حساسة أو بيانات صحية. نطلب منك عدم مشاركة أي معلومات حساسة من خلال التطبيق.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">© 2026 Vanessa Smude</p>
          <p className="text-xs text-gray-400 mt-1">جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}
