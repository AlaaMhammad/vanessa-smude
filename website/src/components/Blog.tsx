import { VanessaLogo } from './VanessaLogo';
import { ArrowRight, Calendar, Clock, ChevronLeft } from 'lucide-react';

interface BlogProps {
  onBack: () => void;
  onArticle: (id: number) => void;
}

export function Blog({ onBack, onArticle }: BlogProps) {
  const articles = [
    {
      id: 1,
      title: 'كيف تبني تطبيق ويب احترافي باستخدام React و TypeScript',
      excerpt: 'دليل شامل من فريق Hoska Dev لتطوير تطبيقات ويب حديثة وقابلة للتوسع باستخدام أحدث التقنيات',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
      date: '15 يناير 2024',
      readTime: '12 دقيقة'
    },
    {
      id: 2,
      title: 'دليل شامل لتطوير تطبيقات الجوال باستخدام التقنيات الحديثة',
      excerpt: 'تعرف على كيفية بناء تطبيقات جوال احترافية مع خبراء Hoska Dev في تطوير التطبيقات',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop',
      date: '10 يناير 2024',
      readTime: '15 دقيقة'
    },
    {
      id: 3,
      title: 'أفضل الممارسات في تطوير تطبيقات SaaS من خبرة Hoska Dev',
      excerpt: 'استراتيجيات وممارسات مجربة من فريق Hoska Dev لبناء منتجات SaaS ناجحة وقابلة للتوسع',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      date: '5 يناير 2024',
      readTime: '14 دقيقة'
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
          <h1 className="text-5xl text-gray-900 mb-6">مدونة Vanessa Smude</h1>
          <p className="text-xl text-gray-600">مقالات تقنية وتطويرية من فريق خبراء البرمجة</p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-1 gap-8">
            {articles.map((article) => (
              <div 
                key={article.id}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all cursor-pointer"
                onClick={() => onArticle(article.id)}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-8">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <h2 className="text-2xl text-gray-900 mb-4">{article.title}</h2>
                    <p className="text-gray-600 mb-6">{article.excerpt}</p>
                    <button className="text-pink-600 hover:text-pink-700 flex items-center gap-2 transition-colors">
                      <span>اقرأ المزيد</span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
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
