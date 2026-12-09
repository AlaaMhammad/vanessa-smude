import { Order } from '../App';
import { Scissors, Palette, Sparkles, Calendar, CheckCircle, Clock } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
  onTrackOrder?: (order: Order) => void;
}

export function HomeScreen({ onSelectService, onViewHistory, orders, onTrackOrder }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  return (
    <div className="p-6 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl text-gray-900 mb-1">مرحباً بك</h1>
        <p className="text-gray-600">كيف يمكننا مساعدتك اليوم؟</p>
      </div>

      {/* Main CTA */}
      <button
        onClick={onSelectService}
        className="w-full bg-gradient-to-l from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-2xl p-6 mb-8 transition-all"
      >
        <div className="text-right">
          <h3 className="text-xl mb-2">احجزي موعدك</h3>
          <p className="text-pink-100 text-sm">اختاري من خدماتنا المتنوعة</p>
        </div>
      </button>

      {/* Services Grid */}
      <div className="mb-8">
        <h3 className="text-lg text-gray-900 mb-4">الخدمات</h3>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={onSelectService}
            className="bg-white border border-gray-100 rounded-xl p-4 hover:border-pink-200 transition-colors"
          >
            <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Scissors className="w-6 h-6 text-pink-600" />
            </div>
            <p className="text-sm text-gray-900">قص وتصفيف</p>
            <p className="text-xs text-gray-500 mt-1">من 120 ر.س</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-white border border-gray-100 rounded-xl p-4 hover:border-purple-200 transition-colors"
          >
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Palette className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-sm text-gray-900">صبغة</p>
            <p className="text-xs text-gray-500 mt-1">من 200 ر.س</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-white border border-gray-100 rounded-xl p-4 hover:border-amber-200 transition-colors"
          >
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6 text-amber-600" />
            </div>
            <p className="text-sm text-gray-900">مكياج</p>
            <p className="text-xs text-gray-500 mt-1">من 150 ر.س</p>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-8">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white border border-gray-100 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-pink-50 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Calendar className="w-5 h-5 text-pink-600" />
            </div>
            <p className="text-2xl text-gray-900 mb-1">{orders.length}</p>
            <p className="text-xs text-gray-600">إجمالي الطلبات</p>
          </div>
          
          <div className="bg-white border border-gray-100 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center mx-auto mb-2">
              <CheckCircle className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-2xl text-gray-900 mb-1">{completedOrders.length}</p>
            <p className="text-xs text-gray-600">مكتملة</p>
          </div>
          
          <div className="bg-white border border-gray-100 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-2xl text-gray-900 mb-1">{pendingOrders.length}</p>
            <p className="text-xs text-gray-600">جارية</p>
          </div>
        </div>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg text-gray-900">الحجوزات الحالية</h3>
            <span className="text-sm text-gray-500">{pendingOrders.length}</span>
          </div>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="bg-white border border-gray-100 rounded-xl p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      order.serviceType === 'haircut' ? 'bg-pink-50' :
                      order.serviceType === 'coloring' ? 'bg-purple-50' : 'bg-amber-50'
                    }`}>
                      {order.serviceType === 'haircut' ? <Scissors className="w-6 h-6 text-pink-600" /> :
                       order.serviceType === 'coloring' ? <Palette className="w-6 h-6 text-purple-600" /> :
                       <Sparkles className="w-6 h-6 text-amber-600" />}
                    </div>
                    <div>
                      <p className="text-gray-900">
                        {order.serviceType === 'haircut' ? 'قص وتصفيف' : 
                         order.serviceType === 'coloring' ? 'صبغة وهايلايت' : 'مكياج وعناية'}
                      </p>
                      <p className="text-sm text-gray-500">{order.date} • {order.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    order.status === 'in-progress' 
                      ? 'bg-amber-50 text-amber-700 border border-amber-200' 
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}>
                    {order.status === 'in-progress' ? 'جاري التنفيذ' : 'قيد الانتظار'}
                  </span>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-sm text-gray-700">{order.address}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-lg text-gray-900">{order.price} ر.س</p>
                  <button 
                    onClick={() => onTrackOrder && onTrackOrder(order)}
                    className="text-sm text-pink-600 hover:text-pink-700 transition-colors"
                  >
                    تتبع الطلب
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
