import { useState } from 'react';
import { VanessaLogo } from './VanessaLogo';
import { ArrowRight, Mail, Phone, MapPin, Send, Instagram, Twitter, Linkedin, ExternalLink } from 'lucide-react';

interface ContactProps {
  onBack: () => void;
}

export function Contact({ onBack }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // في التطبيق الحقيقي، سنرسل البيانات إلى API
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6" dir="rtl">
        <div className="max-w-md w-full bg-white border border-gray-100 rounded-2xl p-8 text-center">
          <div className="w-20 h-20 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">✓</span>
          </div>
          <h2 className="text-2xl text-gray-900 mb-3">تم الإرسال بنجاح!</h2>
          <p className="text-gray-600 mb-6">
            شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.
          </p>
          <button
            onClick={onBack}
            className="bg-gradient-to-l from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl transition-all"
          >
            العودة للرئيسية
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-100 p-2">
                <VanessaLogo />
              </div>
              <span className="text-xl text-gray-900">Vanessa Smude</span>
            </div>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              <span>العودة للرئيسية</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-pink-50 to-purple-50 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl text-gray-900 mb-6">تواصل معنا</h1>
          <p className="text-xl text-gray-600">نحن هنا للإجابة على جميع استفساراتك</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl text-gray-900 mb-6">معلومات الاتصال</h2>
              <p className="text-gray-600 mb-8">
                يسعدنا سماع أخبارك! سواء كان لديك سؤال عن خدماتنا، تحتاج مساعدة في الحجز، أو تريد التعاون معنا، فريقنا جاهز للمساعدة.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 mb-1">البريد الإلكتروني</h3>
                    <a href="mailto:info@vanessasmude.shop" className="text-gray-600 hover:text-pink-600 transition-colors">
                      info@vanessasmude.shop
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 mb-1">الهاتف</h3>
                    <a href="tel:+966501234567" className="text-gray-600 hover:text-purple-600 transition-colors">
                      +966 50 123 4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 mb-1">العنوان</h3>
                    <p className="text-gray-600">
                      الرياض، المملكة العربية السعودية
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-12">
                <h3 className="text-gray-900 mb-4">تابعنا على</h3>
                <div className="flex gap-3">
                  <a href="#" className="w-12 h-12 bg-white border border-gray-200 hover:border-pink-300 rounded-xl flex items-center justify-center transition-colors">
                    <Instagram className="w-5 h-5 text-gray-600" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white border border-gray-200 hover:border-pink-300 rounded-xl flex items-center justify-center transition-colors">
                    <Twitter className="w-5 h-5 text-gray-600" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white border border-gray-200 hover:border-pink-300 rounded-xl flex items-center justify-center transition-colors">
                    <Linkedin className="w-5 h-5 text-gray-600" />
                  </a>
                </div>
              </div>

              {/* Hoska Dev Credit */}
              <div className="mt-12 bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100 rounded-2xl p-6">
                <h3 className="text-gray-900 mb-2">تم التطوير بواسطة</h3>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 transition-colors text-lg"
                >
                  <span className="font-bold">Hoska Dev</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  شركة متخصصة في تطوير تطبيقات الويب والجوال الاحترافية
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8">
              <h2 className="text-2xl text-gray-900 mb-6">أرسل رسالة</h2>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">الاسم الكامل</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="محمد أحمد"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">رقم الهاتف</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+966 50 123 4567"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">الرسالة</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="كيف يمكننا مساعدتك؟"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-l from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <span>إرسال الرسالة</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400 text-sm mb-2">© 2024 Vanessa Smude. جميع الحقوق محفوظة</p>
          <p className="text-gray-500 text-xs">
            تم التطوير بواسطة{' '}
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-pink-400 hover:text-pink-300 transition-colors"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
