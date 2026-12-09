import { VanessaLogo } from './VanessaLogo';
import { Sparkles, Star, Download, MessageSquare, Scissors, Palette, Shield, Clock, Award, ChevronLeft, Instagram, Twitter, Linkedin } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
  onContact: () => void;
}

export function LandingPage({ onGetStarted, onBlog, onContact }: LandingPageProps) {
  const reviews = [
    {
      name: 'سارة العتيبي',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تجربة رائعة! الخدمة احترافية والأخصائيات محترفات جداً. أنصح الجميع بتجربة Vanessa Smude'
    },
    {
      name: 'نورة المطيري',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      text: 'راحة وجودة عالية في منزلي. التطبيق سهل الاستخدام والحجز سريع. خدمة ممتازة'
    },
    {
      name: 'ريم الدوسري',
      photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أفضل تطبيق للخدمات المنزلية! الأسعار مناسبة والجودة عالية جداً'
    }
  ];

  const features = [
    {
      icon: Clock,
      title: 'حجز سريع',
      description: 'احجزي موعدك في دقائق'
    },
    {
      icon: Shield,
      title: 'آمن وموثوق',
      description: 'جميع الأخصائيات معتمدات'
    },
    {
      icon: Award,
      title: 'جودة عالية',
      description: 'خدمات احترافية مضمونة'
    },
    {
      icon: Star,
      title: 'تقييمات ممتازة',
      description: '4.9 من 5 نجوم'
    }
  ];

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
            <div className="flex items-center gap-6">
              <button onClick={onBlog} className="text-gray-600 hover:text-gray-900 transition-colors">المدونة</button>
              <button onClick={onContact} className="text-gray-600 hover:text-gray-900 transition-colors">تواصل معنا</button>
              <button 
                onClick={onGetStarted}
                className="bg-gradient-to-l from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-6 py-2 rounded-xl transition-all"
              >
                ابدأ الآن
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl text-gray-900 mb-6 leading-tight">
                جمالك يبدأ من <span className="text-transparent bg-clip-text bg-gradient-to-l from-pink-600 to-purple-600">منزلك</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                احجزي موعدك الآن واستمتعي بخدمات التجميل الاحترافية في راحة منزلك
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={onGetStarted}
                  className="bg-gradient-to-l from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl transition-all flex items-center gap-2 text-lg"
                >
                  <Sparkles className="w-5 h-5" />
                  ابدأ الآن
                </button>
                <button className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-xl transition-all border border-gray-200 flex items-center gap-2 text-lg">
                  <Download className="w-5 h-5" />
                  حمّل التطبيق
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <p className="text-3xl text-gray-900 mb-1">10K+</p>
                  <p className="text-sm text-gray-600">عميلة سعيدة</p>
                </div>
                <div>
                  <p className="text-3xl text-gray-900 mb-1">500+</p>
                  <p className="text-sm text-gray-600">أخصائية معتمدة</p>
                </div>
                <div>
                  <p className="text-3xl text-gray-900 mb-1">4.9</p>
                  <p className="text-sm text-gray-600">تقييم التطبيق</p>
                </div>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-300 to-purple-300 rounded-3xl blur-3xl opacity-30"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop" 
                  alt="Beauty Services"
                  className="rounded-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600">خدمات تجميل احترافية في منزلك</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                <Scissors className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">قص وتصفيف</h3>
              <p className="text-gray-600 mb-4">قص شعر احترافي، تصفيف بالفير، سشوار وتسريحات خاصة</p>
              <p className="text-2xl text-gray-900">من 120 <span className="text-base">ر.س</span></p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-50 border border-purple-100 rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Palette className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">صبغة وهايلايت</h3>
              <p className="text-gray-600 mb-4">صبغة كاملة، هايلايت، أومبري، بالياج مع علاج للشعر</p>
              <p className="text-2xl text-gray-900">من 200 <span className="text-base">ر.س</span></p>
            </div>
            
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">مكياج وعناية</h3>
              <p className="text-gray-600 mb-4">مكياج سهرة، مكياج عروس، عناية بالبشرة وتنظيف</p>
              <p className="text-2xl text-gray-900">من 150 <span className="text-base">ر.س</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">لماذا Vanessa Smude؟</h2>
            <p className="text-xl text-gray-600">مميزات تجعلنا الخيار الأفضل</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 text-center hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-pink-600" />
                  </div>
                  <h3 className="text-lg text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ماذا يقول عملاؤنا عنا</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <img src={review.photo} alt={review.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="text-gray-900">{review.name}</h4>
                    <div className="flex gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-pink-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl text-white mb-6">جاهزة للبدء؟</h2>
          <p className="text-xl text-pink-100 mb-8">احجزي أول جلسة الآن واحصلي على خصم 20%</p>
          <button 
            onClick={onGetStarted}
            className="bg-white hover:bg-gray-50 text-pink-600 px-8 py-4 rounded-xl transition-all text-lg inline-flex items-center gap-2"
          >
            ابدأ الآن
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg p-1.5">
                  <VanessaLogo />
                </div>
                <span className="text-lg">Vanessa Smude</span>
              </div>
              <p className="text-gray-400 text-sm">خدمات التجميل المنزلية الأولى في المملكة</p>
            </div>
            
            <div>
              <h4 className="text-white mb-4">روابط سريعة</h4>
              <div className="space-y-2">
                <button onClick={onBlog} className="block text-gray-400 hover:text-white transition-colors text-sm">المدونة</button>
                <button onClick={onContact} className="block text-gray-400 hover:text-white transition-colors text-sm">تواصل معنا</button>
                <button className="block text-gray-400 hover:text-white transition-colors text-sm">سياسة الخصوصية</button>
              </div>
            </div>
            
            <div>
              <h4 className="text-white mb-4">الخدمات</h4>
              <div className="space-y-2">
                <p className="text-gray-400 text-sm">قص وتصفيف</p>
                <p className="text-gray-400 text-sm">صبغة وهايلايت</p>
                <p className="text-gray-400 text-sm">مكياج وعناية</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-white mb-4">تابعنا</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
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
        </div>
      </footer>
    </div>
  );
}
