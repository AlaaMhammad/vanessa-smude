import { VanessaLogo } from './VanessaLogo';
import { ArrowRight, Calendar, Clock, ExternalLink } from 'lucide-react';

interface BlogArticle1Props {
  onBack: () => void;
}

export function BlogArticle1({ onBack }: BlogArticle1Props) {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4">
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
              <span>العودة للمدونة</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>15 يناير 2024</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>12 دقيقة قراءة</span>
            </div>
          </div>
          <h1 className="text-4xl text-gray-900 mb-6 leading-tight">
            كيف تبني تطبيق ويب احترافي باستخدام React و TypeScript
          </h1>
          <p className="text-xl text-gray-600">
            دليل شامل من فريق Hoska Dev لتطوير تطبيقات ويب حديثة وقابلة للتوسع
          </p>
        </div>

        {/* Featured Image */}
        <img 
          src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop" 
          alt="React TypeScript Development"
          className="w-full h-96 object-cover rounded-2xl mb-12"
        />

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100 rounded-2xl p-6 mb-8">
            <p className="text-gray-700 mb-0">
              <strong>ملاحظة:</strong> هذا المقال مقدم من فريق{' '}
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700 inline-flex items-center gap-1"
              >
                Hoska Dev
                <ExternalLink className="w-4 h-4" />
              </a>
              ، الشركة المتخصصة في تطوير تطبيقات الويب والجوال الاحترافية.
            </p>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">المقدمة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في عالم تطوير الويب الحديث، أصبحت React و TypeScript من أكثر التقنيات طلباً واستخداماً في بناء تطبيقات الويب الاحترافية. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، نعتمد على هذه التقنيات في معظم مشاريعنا نظراً لقوتها ومرونتها وقابليتها للتوسع. في هذا المقال، سنأخذك في رحلة شاملة لفهم كيفية بناء تطبيق ويب احترافي باستخدام React و TypeScript.
          </p>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">لماذا React و TypeScript؟</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            React هي مكتبة JavaScript شهيرة تم تطويرها بواسطة Facebook وتستخدم لبناء واجهات المستخدم التفاعلية. أما TypeScript فهي لغة برمجة مبنية على JavaScript تضيف نظام الأنواع الثابتة (Static Typing) مما يجعل الكود أكثر أماناً وسهولة في الصيانة.
          </p>
          
          <p className="text-gray-700 mb-6 leading-relaxed">
            في تجربتنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، وجدنا أن الجمع بين React و TypeScript يوفر العديد من المزايا:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>اكتشاف الأخطاء في وقت التطوير قبل التشغيل</li>
            <li>تحسين تجربة المطور مع الإكمال التلقائي الذكي</li>
            <li>توثيق ذاتي للكود من خلال الأنواع</li>
            <li>سهولة إعادة الهيكلة والصيانة</li>
            <li>تقليل الأخطاء في المشاريع الكبيرة</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">البداية: إعداد البيئة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            قبل البدء في تطوير التطبيق، نحتاج إلى إعداد بيئة التطوير. في Hoska Dev، نستخدم Vite كأداة بناء (Build Tool) نظراً لسرعتها الفائقة مقارنة بالأدوات الأخرى.
          </p>

          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm">
              npm create vite@latest my-app -- --template react-ts<br/>
              cd my-app<br/>
              npm install<br/>
              npm run dev
            </code>
          </div>

          <p className="text-gray-700 mb-6 leading-relaxed">
            هذه الأوامر ستنشئ مشروع React مع TypeScript جاهز للعمل. يمكنك زيارة موقع <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a> للحصول على استشارات مجانية حول إعداد المشاريع الاحترافية.
          </p>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">هيكلة المشروع</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            الهيكلة الجيدة للمشروع هي أساس النجاح. في Hoska Dev، نتبع هيكلية واضحة ومنظمة تسهل العمل الجماعي والصيانة المستقبلية:
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-6">
            <pre className="text-sm text-gray-800 overflow-x-auto">
{`src/
├── components/       # المكونات القابلة لإعادة الاستخدام
├── pages/           # صفحات التطبيق
├── hooks/           # Custom React Hooks
├── services/        # خدمات API والمنطق
├── types/           # تعريفات TypeScript
├── utils/           # دوال مساعدة
├── styles/          # ملفات الأنماط
└── App.tsx          # المكون الرئيسي`}
            </pre>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">كتابة المكونات مع TypeScript</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            أحد أهم جوانب تطوير React مع TypeScript هو كتابة المكونات بطريقة آمنة من حيث الأنواع. دعنا نرى مثالاً عملياً:
          </p>

          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`interface ButtonProps {
  text: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export function Button({ 
  text, 
  onClick, 
  variant = 'primary',
  disabled = false 
}: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant}\`}
    >
      {text}
    </button>
  );
}`}
            </code>
          </div>

          <p className="text-gray-700 mb-6 leading-relaxed">
            هذا المثال يوضح كيفية تعريف Props بشكل دقيق باستخدام TypeScript. فريقنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a> يطبق هذه الممارسات في جميع المشاريع لضمان جودة الكود.
          </p>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">إدارة الحالة (State Management)</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            إدارة الحالة في التطبيقات الكبيرة تحتاج إلى تخطيط جيد. نحن في Hoska Dev نستخدم عدة حلول حسب حجم المشروع:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>useState و useReducer:</strong> للحالات المحلية البسيطة</li>
            <li><strong>Context API:</strong> لمشاركة الحالة بين المكونات</li>
            <li><strong>Zustand أو Redux Toolkit:</strong> للتطبيقات المعقدة</li>
          </ul>

          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`// مثال على استخدام useState مع TypeScript
import { useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

function UserProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // باقي الكود...
}`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">التعامل مع API</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            التعامل مع الـ API بشكل آمن ومنظم هو أمر حيوي. في Hoska Dev، نستخدم Axios مع TypeScript لتحديد أنواع الاستجابات:
          </p>

          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`// types/api.ts
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

// services/userService.ts
import axios from 'axios';
import { ApiResponse, User } from '../types';

export async function getUser(id: number): Promise<User> {
  const response = await axios.get<ApiResponse<User>>(
    \`/api/users/\${id}\`
  );
  return response.data.data;
}`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">التصميم والأنماط</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في Hoska Dev، نستخدم Tailwind CSS لتصميم واجهات المستخدم. Tailwind يتكامل بشكل ممتاز مع React و TypeScript ويوفر تجربة تطوير سريعة ومرنة.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            يمكنك أيضاً استخدام مكتبات المكونات الجاهزة مثل Material-UI أو Chakra UI التي توفر دعماً كاملاً لـ TypeScript.
          </p>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الاختبار (Testing)</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            الاختبار جزء لا يتجزأ من تطوير التطبيقات الاحترافية. نستخدم في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a> مجموعة من أدوات الاختبار:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Vitest:</strong> لاختبار الوحدات (Unit Tests)</li>
            <li><strong>React Testing Library:</strong> لاختبار المكونات</li>
            <li><strong>Playwright:</strong> للاختبارات الشاملة (E2E)</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الأداء والتحسين</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            تحسين الأداء مهم للغاية في تطبيقات الويب الحديثة. إليك بعض النصائح من خبراء Hoska Dev:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>استخدم React.memo لمنع إعادة الرسم غير الضرورية</li>
            <li>استخدم useMemo و useCallback للحسابات الثقيلة</li>
            <li>قسّم الكود (Code Splitting) باستخدام React.lazy</li>
            <li>استخدم Virtual Scrolling للقوائم الطويلة</li>
            <li>قلل حجم Bundle باستخدام Tree Shaking</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">النشر والإطلاق</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            بعد الانتهاء من التطوير، يأتي وقت النشر. في Hoska Dev، نستخدم خدمات متعددة للنشر حسب احتياجات العميل:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Vercel:</strong> سريع ومثالي لتطبيقات React</li>
            <li><strong>Netlify:</strong> سهل الاستخدام مع دعم CI/CD</li>
            <li><strong>AWS:</strong> للمشاريع الكبيرة التي تحتاج تحكم كامل</li>
            <li><strong>Azure:</strong> للشركات التي تستخدم نظام Microsoft البيئي</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الخلاصة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            بناء تطبيق ويب احترافي باستخدام React و TypeScript يتطلب فهماً عميقاً للتقنيات والممارسات الأفضل. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، نطبق هذه المبادئ في جميع مشاريعنا لضمان تقديم منتجات عالية الجودة لعملائنا.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            إذا كنت تبحث عن فريق محترف لتطوير تطبيق ويب لمشروعك، فلا تتردد في التواصل مع فريق Hoska Dev من خلال موقعنا <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">hoskadev.com</a> أو متابعتنا على منصات التواصل الاجتماعي للحصول على المزيد من النصائح والمقالات التقنية.
          </p>

          <div className="bg-gradient-to-br from-pink-600 to-purple-600 text-white rounded-2xl p-8 mt-12">
            <h3 className="text-2xl mb-4">هل تحتاج مساعدة في تطوير تطبيقك؟</h3>
            <p className="mb-6">
              فريق Hoska Dev جاهز لمساعدتك في تحويل فكرتك إلى تطبيق ويب احترافي. نحن نقدم خدمات تطوير شاملة من التخطيط إلى الإطلاق.
            </p>
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-pink-600 px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <span>تواصل معنا الآن</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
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
