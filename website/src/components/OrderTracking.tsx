import { Order } from '../App';
import { 
  ArrowRight, 
  Scissors, 
  Palette, 
  Sparkles, 
  MapPin, 
  Calendar, 
  Clock, 
  DollarSign, 
  User,
  Phone,
  CheckCircle2,
  AlertCircle,
  Loader2,
  PackageCheck,
  Star
} from 'lucide-react';

interface OrderTrackingProps {
  order: Order;
  onBack: () => void;
}

export function OrderTracking({ order, onBack }: OrderTrackingProps) {
  const getServiceName = (type: string) => {
    switch(type) {
      case 'haircut': return 'قص وتصفيف شعر';
      case 'coloring': return 'صبغة وهايلايت';
      case 'makeup': return 'مكياج وعناية';
      default: return 'خدمة';
    }
  };

  const getServiceIcon = (type: string) => {
    switch(type) {
      case 'haircut': return { Icon: Scissors, bg: 'bg-pink-50', color: 'text-pink-600' };
      case 'coloring': return { Icon: Palette, bg: 'bg-purple-50', color: 'text-purple-600' };
      case 'makeup': return { Icon: Sparkles, bg: 'bg-amber-50', color: 'text-amber-600' };
      default: return { Icon: Sparkles, bg: 'bg-gray-50', color: 'text-gray-600' };
    }
  };

  const serviceInfo = getServiceIcon(order.serviceType);
  const ServiceIcon = serviceInfo.Icon;

  const totalWithTax = (order.price * 1.15).toFixed(2);
  const tax = (order.price * 0.15).toFixed(2);

  const steps = [
    { 
      id: 1, 
      title: 'تم استلام الطلب', 
      description: 'تم استلام طلبك بنجاح',
      completed: true,
      icon: CheckCircle2
    },
    { 
      id: 2, 
      title: 'جاري المراجعة', 
      description: 'يتم مراجعة تفاصيل الطلب',
      completed: order.status !== 'pending',
      icon: AlertCircle
    },
    { 
      id: 3, 
      title: 'جاري التنفيذ', 
      description: 'الأخصائية في الطريق إليكِ',
      completed: order.status === 'in-progress' || order.status === 'completed',
      icon: Loader2
    },
    { 
      id: 4, 
      title: 'تم الإنجاز', 
      description: 'تم إنجاز الخدمة بنجاح',
      completed: order.status === 'completed',
      icon: PackageCheck
    }
  ];

  const specialistInfo = {
    name: 'نورة العبدالله',
    phone: '+966 50 123 4567',
    rating: 4.9,
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
  };

  return (
    <div className="pb-24 bg-gray-50 min-h-screen" dir="rtl">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 p-6">
        <button 
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
          <span>رجوع</span>
        </button>
        
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-16 h-16 ${serviceInfo.bg} rounded-2xl flex items-center justify-center`}>
            <ServiceIcon className={`w-8 h-8 ${serviceInfo.color}`} />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl text-gray-900 mb-1">تتبع الطلب</h1>
            <p className="text-gray-600">{getServiceName(order.serviceType)}</p>
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">رقم الطلب</p>
              <p className="text-xl text-gray-900">#{order.id}</p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm border ${
              order.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
              order.status === 'in-progress' ? 'bg-amber-50 text-amber-700 border-amber-200' :
              order.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
              'bg-blue-50 text-blue-700 border-blue-200'
            }`}>
              {order.status === 'completed' ? 'مكتمل' :
               order.status === 'in-progress' ? 'جاري التنفيذ' :
               order.status === 'cancelled' ? 'ملغي' :
               'قيد الانتظار'}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Timeline */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <h3 className="text-lg text-gray-900 mb-6">حالة الطلب</h3>
          
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;
              
              return (
                <div key={step.id} className="relative">
                  {!isLast && (
                    <div className={`absolute right-[23px] top-12 w-0.5 h-full ${
                      step.completed ? 'bg-green-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                  
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 relative z-10 border-2 ${
                      step.completed 
                        ? 'bg-green-500 border-green-500' 
                        : 'bg-gray-50 border-gray-200'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        step.completed ? 'text-white' : 'text-gray-400'
                      } ${step.id === 3 && order.status === 'in-progress' ? 'animate-spin' : ''}`} />
                    </div>
                    
                    <div className="flex-1 pb-2">
                      <h4 className={`mb-1 ${
                        step.completed ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </h4>
                      <p className="text-sm text-gray-600">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Specialist Info */}
        {(order.status === 'in-progress' || order.status === 'completed') && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h3 className="text-lg text-gray-900 mb-4">معلومات الأخصائية</h3>
            
            <div className="flex items-center gap-4 mb-4">
              <img 
                src={specialistInfo.photo} 
                alt={specialistInfo.name}
                className="w-16 h-16 rounded-full border-2 border-gray-200"
              />
              <div className="flex-1">
                <h4 className="text-gray-900 mb-1">{specialistInfo.name}</h4>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-sm text-gray-700">{specialistInfo.rating}</span>
                  <span className="text-sm text-gray-500">(120+ تقييم)</span>
                </div>
              </div>
            </div>
            
            <a 
              href={`tel:${specialistInfo.phone}`}
              className="flex items-center justify-center gap-3 bg-gradient-to-l from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl transition-all w-full"
            >
              <Phone className="w-5 h-5" />
              <span>اتصال بالأخصائية</span>
            </a>
          </div>
        )}

        {/* Order Details */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <h3 className="text-lg text-gray-900 mb-4">تفاصيل الطلب</h3>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
              <Calendar className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-1">التاريخ</p>
                <p className="text-gray-900">{order.date}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
              <Clock className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-1">الوقت</p>
                <p className="text-gray-900">{order.time}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
              <MapPin className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-1">العنوان</p>
                <p className="text-gray-900">{order.address}</p>
              </div>
            </div>
            
            {order.details && (
              <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
                <AlertCircle className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">تفاصيل الخدمة</p>
                  <p className="text-gray-900">{order.details}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Price Summary */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <h3 className="text-lg text-gray-900 mb-4">ملخص الفاتورة</h3>
          
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">السعر الأساسي</span>
              <span className="text-gray-900">{order.price} ر.س</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">ضريبة القيمة المضافة (15%)</span>
              <span className="text-gray-900">{tax} ر.س</span>
            </div>
            <div className="pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-gray-900">المجموع الإجمالي</span>
                <span className="text-2xl text-gray-900">{totalWithTax} <span className="text-base">ر.س</span></span>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-700" />
            <span className="text-sm text-green-700">الدفع نقداً عند الانتهاء من الخدمة</span>
          </div>
        </div>
      </div>
    </div>
  );
}
