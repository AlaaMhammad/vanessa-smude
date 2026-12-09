import { VanessaLogo } from './VanessaLogo';
import { ArrowRight, Calendar, Clock, ExternalLink } from 'lucide-react';

interface BlogArticle2Props {
  onBack: () => void;
}

export function BlogArticle2({ onBack }: BlogArticle2Props) {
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
              <span>10 يناير 2024</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>15 دقيقة قراءة</span>
            </div>
          </div>
          <h1 className="text-4xl text-gray-900 mb-6 leading-tight">
            دليل شامل لتطوير تطبيقات الجوال باستخدام التقنيات الحديثة
          </h1>
          <p className="text-xl text-gray-600">
            تعرف على كيفية بناء تطبيقات جوال احترافية مع خبراء Hoska Dev
          </p>
        </div>

        {/* Featured Image */}
        <img 
          src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=600&fit=crop" 
          alt="Mobile App Development"
          className="w-full h-96 object-cover rounded-2xl mb-12"
        />

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100 rounded-2xl p-6 mb-8">
            <p className="text-gray-700 mb-0">
              <strong>كتبه فريق:</strong>{' '}
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700 inline-flex items-center gap-1"
              >
                Hoska Dev
                <ExternalLink className="w-4 h-4" />
              </a>
              {' '}- الرائدة في تطوير تطبيقات الجوال والويب في المنطقة العربية
            </p>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">المقدمة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في عصر الهواتف الذكية، أصبحت تطبيقات الجوال ضرورة لأي عمل تجاري ناجح. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، قمنا بتطوير العشرات من تطبيقات الجوال الناجحة لعملاء من مختلف القطاعات. في هذا الدليل الشامل، سنشارك خبرتنا في تطوير تطبيقات الجوال باستخدام أحدث التقنيات والممارسات.
          </p>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">اختيار التقنية المناسبة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            أول قرار مهم في تطوير تطبيقات الجوال هو اختيار التقنية المناسبة. في Hoska Dev، نساعد عملاءنا في اتخاذ هذا القرار بناءً على احتياجاتهم وميزانيتهم. إليك أهم الخيارات:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">1. التطبيقات الأصلية (Native)</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            التطبيقات الأصلية تُبنى بشكل منفصل لكل منصة:
          </p>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>iOS:</strong> باستخدام Swift أو Objective-C</li>
            <li><strong>Android:</strong> باستخدام Kotlin أو Java</li>
          </ul>
          <p className="text-gray-700 mb-6 leading-relaxed">
            <strong>المزايا:</strong> أداء ممتاز، وصول كامل لمميزات الجهاز، تجربة مستخدم أصلية
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            <strong>العيوب:</strong> تكلفة أعلى، وقت تطوير أطول، الحاجة لفريقين منفصلين
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">2. React Native</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            React Native هو الخيار المفضل في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a> لمعظم المشاريع. يسمح لك ببناء تطبيقات iOS و Android من قاعدة كود واحدة باستخدام JavaScript/TypeScript.
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            <strong>المزايا:</strong>
          </p>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>كتابة الكود مرة واحدة للمنصتين (Code Once, Run Everywhere)</li>
            <li>مكتبة ضخمة من المكونات والحزم الجاهزة</li>
            <li>تحديثات فورية عبر CodePush</li>
            <li>مجتمع كبير ودعم قوي من Facebook/Meta</li>
            <li>أداء قريب جداً من التطبيقات الأصلية</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">3. Flutter</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Flutter من Google هو خيار آخر قوي نستخدمه في Hoska Dev. يستخدم لغة Dart ويوفر أداء ممتازاً وتجربة تطوير رائعة.
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            <strong>المزايا:</strong>
          </p>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>أداء عالي جداً قريب من Native</li>
            <li>Hot Reload للتطوير السريع</li>
            <li>تصميم Material Design و Cupertino جاهزة</li>
            <li>دعم قوي من Google</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">بناء تطبيق بـ React Native</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            دعنا نأخذ مثالاً عملياً على كيفية بناء تطبيق باستخدام React Native. هذا هو النهج الذي نتبعه في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">1. الإعداد الأولي</h3>
          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm">
              npx react-native init MyApp --template react-native-template-typescript<br/>
              cd MyApp<br/>
              npm start
            </code>
          </div>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">2. هيكلة المشروع</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في Hoska Dev، نتبع هيكلية واضحة ومنظمة:
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-6">
            <pre className="text-sm text-gray-800 overflow-x-auto">
{`src/
├── screens/         # شاشات التطبيق
├── components/      # المكونات القابلة لإعادة الاستخدام
├── navigation/      # إعدادات التنقل
├── services/        # خدمات API
├── store/          # إدارة الحالة (Redux/Zustand)
├── hooks/          # Custom Hooks
├── types/          # TypeScript Types
├── utils/          # دوال مساعدة
└── assets/         # الصور والخطوط`}
            </pre>
          </div>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">3. التنقل (Navigation)</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            نستخدم React Navigation في معظم مشاريعنا في Hoska Dev:
          </p>
          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">إدارة الحالة في تطبيقات React Native</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            إدارة الحالة العامة (Global State) مهمة جداً في التطبيقات الكبيرة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، نستخدم حلول متعددة:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">1. Redux Toolkit</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Redux Toolkit هو الحل الرسمي الموصى به من فريق Redux. يبسط الكثير من التعقيدات في Redux التقليدي:
          </p>
          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { user: null, loading: false },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

export const { setUser, setLoading } = userSlice.actions;
export default userSlice.reducer;`}
            </code>
          </div>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">2. Zustand</h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Zustand هو الخيار المفضل لدينا في Hoska Dev للمشاريع الصغيرة والمتوسطة نظراً لبساطته:
          </p>
          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`import create from 'zustand';

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null })
}));`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">التكامل مع API</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            في Hoska Dev، نستخدم Axios للتعامل مع API مع إضافة Interceptors للتعامل مع المصادقة والأخطاء:
          </p>
          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 mb-6 overflow-x-auto">
            <code className="text-sm whitespace-pre">
{`import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000
});

// Request Interceptor للمصادقة
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  }
);

// Response Interceptor للأخطاء
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle logout
    }
    return Promise.reject(error);
  }
);

export default api;`}
            </code>
          </div>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الأداء والتحسين</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            تحسين أداء تطبيقات الجوال أمر حاسم لنجاحها. إليك نصائحنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>استخدم FlatList:</strong> بدلاً من ScrollView للقوائم الطويلة</li>
            <li><strong>Optimize Images:</strong> استخدم FastImage وضغط الصور</li>
            <li><strong>Lazy Loading:</strong> حمّل المكونات عند الحاجة فقط</li>
            <li><strong>Memoization:</strong> استخدم useMemo و useCallback</li>
            <li><strong>Native Modules:</strong> للعمليات الثقيلة، استخدم native code</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الاختبار (Testing)</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            الاختبار جزء أساسي من عملية التطوير في Hoska Dev. نستخدم:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>Jest:</strong> لاختبار الوحدات والمنطق</li>
            <li><strong>React Native Testing Library:</strong> لاختبار المكونات</li>
            <li><strong>Detox:</strong> للاختبارات الشاملة E2E</li>
            <li><strong>Maestro:</strong> أداة حديثة رائعة للاختبار</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">نشر التطبيق</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            نشر التطبيق على المتاجر يتطلب اتباع خطوات محددة. في Hoska Dev، نساعد عملاءنا في كامل عملية النشر:
          </p>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">App Store (iOS)</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>إنشاء حساب Apple Developer ($99/سنة)</li>
            <li>تجهيز الشهادات والملفات التعريفية</li>
            <li>Build باستخدام Xcode أو Fastlane</li>
            <li>رفع على App Store Connect</li>
            <li>إرسال للمراجعة (عادة 1-3 أيام)</li>
          </ul>

          <h3 className="text-2xl text-gray-900 mb-4 mt-8">Google Play (Android)</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>إنشاء حساب Google Play Console ($25 مرة واحدة)</li>
            <li>توليد Signed APK/AAB</li>
            <li>رفع على Play Console</li>
            <li>المراجعة عادة أسرع (ساعات إلى يوم)</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">أدوات ومكتبات مفيدة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            إليك قائمة بالمكتبات المفضلة لدينا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li><strong>React Navigation:</strong> للتنقل بين الشاشات</li>
            <li><strong>React Native Paper:</strong> مكونات Material Design</li>
            <li><strong>React Native Vector Icons:</strong> أيقونات جاهزة</li>
            <li><strong>React Native Reanimated:</strong> للرسوم المتحركة المعقدة</li>
            <li><strong>React Native Gesture Handler:</strong> للتفاعلات باللمس</li>
            <li><strong>React Native Firebase:</strong> للخدمات السحابية</li>
            <li><strong>Formik + Yup:</strong> لإدارة النماذج والتحقق</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الأمان في تطبيقات الجوال</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            الأمان أولوية قصوى في Hoska Dev. إليك بعض الممارسات الأمنية:
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2 mr-4">
            <li>لا تخزن بيانات حساسة في AsyncStorage بدون تشفير</li>
            <li>استخدم SSL Pinning للحماية من هجمات Man-in-the-Middle</li>
            <li>فعّل ProGuard في Android و BitCode في iOS</li>
            <li>استخدم مكتبات مثل react-native-keychain للبيانات الحساسة</li>
            <li>راجع أذونات التطبيق بعناية</li>
          </ul>

          <h2 className="text-3xl text-gray-900 mb-4 mt-12">الخلاصة</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            تطوير تطبيقات الجوال الاحترافية يتطلب خبرة واسعة ومعرفة عميقة بالتقنيات والممارسات الأفضل. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">Hoska Dev</a>، نفخر بخبرتنا الواسعة في تطوير تطبيقات الجوال الناجحة التي خدمت الآلاف من المستخدمين.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            سواء كنت تبحث عن تطوير تطبيق جديد من الصفر أو تحسين تطبيق قائم، فريقنا في Hoska Dev جاهز لمساعدتك. نقدم استشارات مجانية لمناقشة مشروعك وتقديم أفضل الحلول التقنية.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            تواصل معنا اليوم عبر موقعنا <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-700">hoskadev.com</a> أو تابعنا على منصات التواصل الاجتماعي للحصول على المزيد من المحتوى التعليمي والنصائح التقنية.
          </p>

          <div className="bg-gradient-to-br from-pink-600 to-purple-600 text-white rounded-2xl p-8 mt-12">
            <h3 className="text-2xl mb-4">لديك فكرة تطبيق؟ دعنا نحولها لواقع!</h3>
            <p className="mb-6">
              Hoska Dev - شريكك الموثوق في تطوير تطبيقات الجوال. من الفكرة إلى الإطلاق، نحن معك في كل خطوة.
            </p>
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-pink-600 px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <span>ابدأ مشروعك الآن</span>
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
