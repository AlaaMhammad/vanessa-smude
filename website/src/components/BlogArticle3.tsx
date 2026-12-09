import { VanessaLogo } from './VanessaLogo';
import { ArrowRight, Calendar, Clock, ExternalLink } from 'lucide-react';

interface BlogArticle3Props {
  onBack: () => void;
}

export function BlogArticle3({ onBack }: BlogArticle3Props) {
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
              <span>5 يناير 2024</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>14 دقيقة قراءة</span>
            </div>
          </div>
          <h1 className="text-4xl text-gray-900 mb-6 leading-tight">
            أفضل الممارسات في تطوير تطبيقات SaaS من خبرة Hoska Dev
          </h1>
          <p className="text-xl text-gray-600">
            استراتيجيات وممارسات مجربة من فريق Hoska Dev لبناء منتجات SaaS ناجحة وقابلة للتوسع
          </p>
        </div>

        {/* Featured Image */}
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop" 
          alt="SaaS Development"
          className="w-full h-96 object-cover rounded-2xl mb-12"
        />

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100 rounded-2xl p-6 mb-8">
            <p className="text-gray-700 mb-0">
              <strong>من خبرة:</strong>{' '}
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700 inline-flex items-center gap-1"
              >
                Hoska Dev
                <ExternalLink className="w-4 h-4" />
              </a>
              {' '}- المتخصصة في تطوير حلول SaaS المتكاملة للشركات والمؤسسات
            </p>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">المقدمة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Software as a Service (SaaS) أصبح النموذج المهيمن في عالم البرمجيات الحديثة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، قمنا بتطوير وإطلاق العديد من منتجات SaaS الناجحة التي تخدم آلاف المستخدمين يومياً. في هذا المقال، سنشارك خبرتنا العملية وأفضل الممارسات التي تعلمناها على مدار السنوات.
          </p>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">ما هو SaaS؟</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            SaaS هو نموذج توصيل البرمجيات عبر الإنترنت حيث يتم استضافة التطبيق وصيانته من قبل المطوّر، ويستخدم العملاء التطبيق عبر المتصفح أو تطبيق الجوال مقابل اشتراك دوري.
          </p>
          
          <p className="text-gray-700 mb-6 leading-relaxed">
            أمثلة معروفة: Salesforce، Slack، Zoom، Shopify، وبالطبع منتجات <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a> المتنوعة.
          </p>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">البنية التقنية المثالية لـ SaaS</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في Hoska Dev، نستخدم بنية تقنية حديثة ومجربة:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">Frontend (الواجهة الأمامية)</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>React/Next.js:</strong> للتطبيقات الويب مع تحسين SEO</li>
            <li><strong>TypeScript:</strong> للأمان والموثوقية</li>
            <li><strong>Tailwind CSS:</strong> للتصميم السريع والاحترافي</li>
            <li><strong>React Query:</strong> لإدارة حالة البيانات من API</li>
            <li><strong>Zustand/Redux:</strong> لإدارة الحالة العامة</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">Backend (الخادم)</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Node.js + Express/Fastify:</strong> لـ APIs سريعة وقابلة للتوسع</li>
            <li><strong>NestJS:</strong> للمشاريع الكبيرة المعقدة</li>
            <li><strong>PostgreSQL:</strong> قاعدة بيانات قوية وموثوقة</li>
            <li><strong>Redis:</strong> للتخزين المؤقت والجلسات</li>
            <li><strong>GraphQL/REST:</strong> حسب احتياجات المشروع</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">البنية التحتية (Infrastructure)</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>AWS/Azure/GCP:</strong> للاستضافة السحابية</li>
            <li><strong>Docker + Kubernetes:</strong> للنشر والتوسع</li>
            <li><strong>GitHub Actions/GitLab CI:</strong> للنشر المستمر</li>
            <li><strong>CloudFlare:</strong> للحماية وتسريع المحتوى</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">نموذج Multi-Tenancy</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في تطبيقات SaaS، نحتاج لدعم عملاء متعددين (Tenants) على نفس البنية التحتية. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، نستخدم نهجين رئيسيين:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">1. Database per Tenant</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            كل عميل له قاعدة بيانات منفصلة. مثالي للعملاء الكبار الذين يحتاجون عزل كامل.
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            <strong>المزايا:</strong> أمان عالي، سهولة التخصيص، إمكانية نقل البيانات بسهولة
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            <strong>العيوب:</strong> تكلفة أعلى، صعوبة الصيانة
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">2. Shared Database with Tenant ID</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            قاعدة بيانات واحدة مع حقل tenant_id في كل جدول. هذا هو النهج الأكثر شيوعاً والذي نستخدمه في معظم منتجات Hoska Dev.
          </p>

          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`// مثال على Row Level Security في PostgreSQL
CREATE POLICY tenant_isolation ON users
  USING (tenant_id = current_setting('app.current_tenant')::uuid);

// في الكود
app.use((req, res, next) => {
  const tenantId = extractTenantId(req);
  req.db.query('SET app.current_tenant = $1', [tenantId]);
  next();
});`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">المصادقة والتفويض (Authentication & Authorization)</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            الأمان أولوية قصوى في أي تطبيق SaaS. في Hoska Dev، نطبق أفضل الممارسات الأمنية:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">المصادقة (Authentication)</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>JWT Tokens مع Refresh Tokens</li>
            <li>OAuth 2.0 للتكامل مع خدمات خارجية</li>
            <li>Multi-Factor Authentication (MFA) للحسابات الحساسة</li>
            <li>Social Login (Google, Microsoft, etc.)</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">التفويض (Authorization)</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            نستخدم نموذج Role-Based Access Control (RBAC):
          </p>

          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`interface Permission {
  resource: string;
  action: 'create' | 'read' | 'update' | 'delete';
}

interface Role {
  name: string;
  permissions: Permission[];
}

const roles: Role[] = [
  {
    name: 'admin',
    permissions: [
      { resource: '*', action: 'create' },
      { resource: '*', action: 'read' },
      { resource: '*', action: 'update' },
      { resource: '*', action: 'delete' }
    ]
  },
  {
    name: 'user',
    permissions: [
      { resource: 'profile', action: 'read' },
      { resource: 'profile', action: 'update' }
    ]
  }
];`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">نظام الاشتراكات والمدفوعات</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            نظام الاشتراكات هو قلب أي تطبيق SaaS. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، نستخدم:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">معالجات الدفع</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Stripe:</strong> الخيار الأفضل عالمياً للمدفوعات المتكررة</li>
            <li><strong>PayPal:</strong> للأسواق التي تفضل PayPal</li>
            <li><strong>Hyperpay/Moyasar:</strong> للسوق السعودي والخليجي</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">خطط الاشتراك</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            نصيحة من Hoska Dev: ابدأ ببساطة ثم طوّر:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Free Tier:</strong> للتجربة وجذب المستخدمين</li>
            <li><strong>Starter:</strong> للأفراد والفرق الصغيرة</li>
            <li><strong>Professional:</strong> للشركات المتوسطة</li>
            <li><strong>Enterprise:</strong> للشركات الكبيرة مع دعم مخصص</li>
          </ul>

          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`interface Plan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: {
    maxUsers: number;
    maxProjects: number;
    storage: number; // GB
    support: 'email' | 'priority' | 'dedicated';
  };
}

const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: {
      maxUsers: 3,
      maxProjects: 5,
      storage: 1,
      support: 'email'
    }
  },
  // ... المزيد من الخطط
];`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">المراقبة والتحليلات (Monitoring & Analytics)</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في Hoska Dev، نؤمن بأن "ما لا يمكن قياسه لا يمكن تحسينه". لذلك نستخدم:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">أدوات المراقبة</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Sentry:</strong> لتتبع الأخطاء والاستثناءات</li>
            <li><strong>DataDog/New Relic:</strong> لمراقبة الأداء</li>
            <li><strong>LogRocket:</strong> لتسجيل جلسات المستخدمين</li>
            <li><strong>Prometheus + Grafana:</strong> للمقاييس المخصصة</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">تحليلات الأعمال</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Google Analytics:</strong> لتتبع سلوك المستخدمين</li>
            <li><strong>Mixpanel/Amplitude:</strong> لتحليل استخدام المنتج</li>
            <li><strong>Hotjar:</strong> لفهم تجربة المستخدم</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">قابلية التوسع (Scalability)</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            بناء تطبيق يتحمل النمو من أهم التحديات. نصائح من خبرتنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">التوسع الأفقي (Horizontal Scaling)</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>استخدم Load Balancers لتوزيع الحمل</li>
            <li>اجعل التطبيق Stateless (بدون حالة محلية)</li>
            <li>استخدم Message Queues (RabbitMQ, Redis) للمهام الطويلة</li>
            <li>فعّل Auto-scaling في الكلاود</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">تحسين قاعدة البيانات</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>استخدم Indexes بحكمة</li>
            <li>Database Replication (Master-Slave)</li>
            <li>Database Sharding للبيانات الضخمة</li>
            <li>استخدم Read Replicas لعمليات القراءة</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">التخزين المؤقت (Caching)</h3>
          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`// استخدام Redis للتخزين المؤقت
import Redis from 'ioredis';
const redis = new Redis();

async function getUser(id: string) {
  // تحقق من الكاش أولاً
  const cached = await redis.get(\`user:\${id}\`);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // إذا لم يوجد، جلب من قاعدة البيانات
  const user = await db.users.findById(id);
  
  // حفظ في الكاش لمدة ساعة
  await redis.setex(\`user:\${id}\`, 3600, JSON.stringify(user));
  
  return user;
}`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">تجربة المستخدم (UX/UI)</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في Hoska Dev، نعتقد أن التصميم الجيد = نمو الأعمال. مبادئنا:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Onboarding سلس:</strong> اجعل الخطوات الأولى سهلة وواضحة</li>
            <li><strong>Empty States:</strong> أرشد المستخدمين الجدد لما يفعلونه</li>
            <li><strong>Loading States:</strong> أظهر حالات التحميل بوضوح</li>
            <li><strong>Error Handling:</strong> رسائل خطأ واضحة ومفيدة</li>
            <li><strong>Responsive Design:</strong> يعمل على جميع الأجهزة</li>
            <li><strong>Dark Mode:</strong> خيار مطلوب في 2024</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">دعم العملاء</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            دعم العملاء الممتاز يميزك عن المنافسين. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، ندمج:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Chat مباشر:</strong> Intercom أو Crisp</li>
            <li><strong>Knowledge Base:</strong> قاعدة معرفية شاملة</li>
            <li><strong>Video Tutorials:</strong> فيديوهات تعليمية</li>
            <li><strong>Email Support:</strong> دعم عبر البريد</li>
            <li><strong>Community Forum:</strong> منتدى للمستخدمين</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الامتثال والخصوصية</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            الالتزام بالقوانين واللوائح ليس اختيارياً:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>GDPR:</strong> للعمل في أوروبا</li>
            <li><strong>CCPA:</strong> لكاليفورنيا</li>
            <li><strong>SOC 2:</strong> للشركات الكبيرة</li>
            <li><strong>ISO 27001:</strong> لأمن المعلومات</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">استراتيجية الإطلاق</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            من خبرة Hoska Dev في إطلاق منتجات SaaS:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">1. MVP (Minimum Viable Product)</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            ابدأ بالحد الأدنى من المميزات التي تحل المشكلة الأساسية. لا تضيع وقتك في بناء ميزات قد لا يحتاجها أحد.
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">2. Beta Testing</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            ادعُ مجموعة صغيرة من المستخدمين للتجربة وإعطاء التعليقات. هذا سيوفر عليك الكثير من المشاكل لاحقاً.
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">3. Soft Launch</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            أطلق لجمهور محدود أولاً، تأكد من استقرار النظام، ثم توسع تدريجياً.
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">4. Growth Hacking</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>برنامج إحالة (Referral Program)</li>
            <li>تسويق بالمحتوى (Content Marketing)</li>
            <li>SEO و SEM</li>
            <li>شراكات استراتيجية</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">المقاييس المهمة (KPIs)</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في Hoska Dev، نتتبع هذه المقاييس باستمرار:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>MRR/ARR:</strong> الإيرادات الشهرية/السنوية المتكررة</li>
            <li><strong>Churn Rate:</strong> معدل إلغاء الاشتراكات</li>
            <li><strong>CAC:</strong> تكلفة اكتساب العميل</li>
            <li><strong>LTV:</strong> القيمة الدائمة للعميل</li>
            <li><strong>NPS:</strong> صافي نقاط الترويج</li>
            <li><strong>Activation Rate:</strong> معدل تفعيل المستخدمين</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الخلاصة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            بناء تطبيق SaaS ناجح هو رحلة طويلة تتطلب تخطيطاً دقيقاً، تنفيذاً محترفاً، وتحسيناً مستمراً. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، نفخر بخبرتنا الواسعة في هذا المجال ومساعدة عملائنا على تحقيق النجاح.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            سواء كنت في مرحلة الفكرة أو لديك منتج قائم تريد تطويره، فريقنا في Hoska Dev جاهز لمساعدتك. نقدم استشارات شاملة وخدمات تطوير متكاملة من التخطيط إلى الإطلاق والتوسع.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            تواصل معنا اليوم عبر <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">hoskadev.com</a> ودعنا نناقش كيف يمكننا مساعدتك في بناء منتج SaaS الناجح القادم. تابعنا أيضاً على منصات التواصل الاجتماعي للحصول على نصائح أسبوعية ومقالات تقنية حصرية.
          </p>

          <div className="bg-gradient-to-br from-pink-600 to-purple-600 text-white rounded-2xl p-8 mt-12">
            <h3 className="text-2xl mb-4">جاهز لبناء منتج SaaS الخاص بك؟</h3>
            <p className="mb-6">
              Hoska Dev - شريكك الموثوق في رحلة بناء وإطلاق منتجات SaaS الناجحة. خبرة، احترافية، ونتائج مضمونة.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-pink-600 px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <span>استشارة مجانية</span>
                <ExternalLink className="w-5 h-5" />
              </a>
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl transition-colors border border-white/30"
              >
                <span>تصفح أعمالنا</span>
              </a>
            </div>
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
