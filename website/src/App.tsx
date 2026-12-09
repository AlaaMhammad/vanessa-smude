import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogArticle1 } from './components/BlogArticle1';
import { BlogArticle2 } from './components/BlogArticle2';
import { BlogArticle3 } from './components/BlogArticle3';
import { Contact } from './components/Contact';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { OrderTracking } from './components/OrderTracking';
import { Home, Star, ShoppingBag, Crown } from 'lucide-react';

export type ServiceType = 'haircut' | 'coloring' | 'makeup';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'haircut',
    date: '2024-11-25',
    time: '10:00',
    address: 'شارع الملك فهد، الرياض',
    status: 'completed',
    price: 200,
    details: 'قص شعر وتصفيف بالفير'
  },
  {
    id: '2',
    serviceType: 'coloring',
    date: '2024-11-20',
    time: '14:00',
    address: 'شارع العليا، الرياض',
    status: 'completed',
    price: 350,
    details: 'صبغة كاملة مع هايلايت'
  },
  {
    id: '3',
    serviceType: 'makeup',
    date: '2024-11-27',
    time: '16:00',
    address: 'حي النرجس، الرياض',
    status: 'in-progress',
    price: 300,
    details: 'مكياج سهرة كامل'
  },
  {
    id: '4',
    serviceType: 'haircut',
    date: '2024-11-22',
    time: '09:00',
    address: 'شارع التخصصي، الرياض',
    status: 'completed',
    price: 180,
    details: 'قص شعر وتسريحة ناعمة'
  },
  {
    id: '5',
    serviceType: 'makeup',
    date: '2024-11-26',
    time: '15:30',
    address: 'حي الملقا، الرياض',
    status: 'in-progress',
    price: 250,
    details: 'مكياج ناعم للمناسبات'
  },
  {
    id: '6',
    serviceType: 'coloring',
    date: '2024-11-18',
    time: '08:00',
    address: 'شارع الأمير سلطان، الرياض',
    status: 'completed',
    price: 400,
    details: 'صبغة أومبري مع علاج'
  },
  {
    id: '7',
    serviceType: 'haircut',
    date: '2024-11-15',
    time: '11:00',
    address: 'حي الياسمين، الرياض',
    status: 'completed',
    price: 150,
    details: 'قص أطراف وتصفيف'
  },
  {
    id: '8',
    serviceType: 'makeup',
    date: '2024-11-28',
    time: '13:00',
    address: 'شارع الملك عبدالله، الرياض',
    status: 'pending',
    price: 280,
    details: 'مكياج عروس تجريبي'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@vanessasmude.shop';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'login' | 'blog' | 'blog-article-1' | 'blog-article-2' | 'blog-article-3' | 'contact' | 'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms' | 'order-tracking'>('landing');
  const [previousScreen, setPreviousScreen] = useState<string>('landing');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setCurrentScreen('home');
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentScreen('home');
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  const handleTrackOrder = (order: Order) => {
    setTrackingOrder(order);
    setCurrentScreen('order-tracking');
  };

  // Landing Page and Public Pages
  if (currentScreen === 'landing') {
    return (
      <LandingPage 
        onGetStarted={() => setCurrentScreen('login')}
        onBlog={() => setCurrentScreen('blog')}
        onContact={() => setCurrentScreen('contact')}
      />
    );
  }

  if (currentScreen === 'blog') {
    return (
      <Blog 
        onBack={() => setCurrentScreen('landing')}
        onArticle={(id) => {
          if (id === 1) setCurrentScreen('blog-article-1');
          else if (id === 2) setCurrentScreen('blog-article-2');
          else if (id === 3) setCurrentScreen('blog-article-3');
        }}
      />
    );
  }

  if (currentScreen === 'blog-article-1') {
    return <BlogArticle1 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'blog-article-2') {
    return <BlogArticle2 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'blog-article-3') {
    return <BlogArticle3 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'contact') {
    return <Contact onBack={() => setCurrentScreen('landing')} />;
  }

  if (!isLoggedIn) {
    if (currentScreen === 'login') {
      return (
        <LoginScreen 
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onPrivacy={() => {
            setPreviousScreen('login');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('login');
            setCurrentScreen('terms');
          }}
          onBack={() => setCurrentScreen('landing')}
        />
      );
    }

    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }

    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }

    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }

    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }

    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-10 h-10 rounded-full border border-gray-200"
              />
            )}
            <div>
              <span className="text-gray-900 block text-sm">{user?.name}</span>
              <span className="text-xs text-gray-500">عضو نشط</span>
            </div>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-pink-600 hover:text-pink-700 text-sm transition-colors"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
            onTrackOrder={handleTrackOrder}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} onTrackOrder={handleTrackOrder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'order-tracking' && trackingOrder && (
          <OrderTracking onBack={() => setCurrentScreen('home')} order={trackingOrder} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 max-w-md mx-auto z-50">
        <div className="flex justify-around items-center py-3 px-4">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
              currentScreen === 'home' 
                ? 'text-pink-600' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={2} />
            <span className="text-xs">الرئيسية</span>
          </button>
          <button
            onClick={() => setCurrentScreen('service')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'text-purple-600' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Star className="w-5 h-5" strokeWidth={2} />
            <span className="text-xs">طلب جديد</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
              currentScreen === 'history' 
                ? 'text-amber-600' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={2} />
            <span className="text-xs">طلباتي</span>
          </button>
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
              currentScreen === 'profile' 
                ? 'text-pink-600' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Crown className="w-5 h-5" strokeWidth={2} />
            <span className="text-xs">الملف</span>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}