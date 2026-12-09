import { useState } from 'react';
import { Order } from '../App';
import { Scissors, Palette, Sparkles, MapPin, MessageSquare, RotateCcw, Eye, Package, DollarSign, Calendar, Clock } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
  onTrackOrder?: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder, onTrackOrder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'in-progress':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'pending':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد الانتظار';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'haircut':
        return 'قص وتصفيف شعر';
      case 'coloring':
        return 'صبغة وهايلايت';
      case 'makeup':
        return 'مكياج وعناية';
      default:
        return 'خدمة';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'haircut':
        return { Icon: Scissors, bg: 'bg-pink-50', color: 'text-pink-600' };
      case 'coloring':
        return { Icon: Palette, bg: 'bg-purple-50', color: 'text-purple-600' };
      case 'makeup':
        return { Icon: Sparkles, bg: 'bg-amber-50', color: 'text-amber-600' };
      default:
        return { Icon: Sparkles, bg: 'bg-gray-50', color: 'text-gray-600' };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const filteredOrders = sortedOrders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-6 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl text-gray-900 mb-1">طلباتي</h1>
        <p className="text-gray-600">تتبعي جميع حجوزاتك وخدماتك</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 rounded-xl whitespace-nowrap transition-colors text-sm border ${
            activeFilter === 'all' 
              ? 'bg-pink-600 text-white border-pink-600' 
              : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
          }`}
        >
          الكل ({orders.length})
        </button>
        <button 
          onClick={() => setActiveFilter('in-progress')}
          className={`px-4 py-2 rounded-xl whitespace-nowrap transition-colors text-sm border ${
            activeFilter === 'in-progress' 
              ? 'bg-amber-600 text-white border-amber-600' 
              : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
          }`}
        >
          جاري التنفيذ ({orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length})
        </button>
        <button 
          onClick={() => setActiveFilter('completed')}
          className={`px-4 py-2 rounded-xl whitespace-nowrap transition-colors text-sm border ${
            activeFilter === 'completed' 
              ? 'bg-green-600 text-white border-green-600' 
              : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
          }`}
        >
          مكتملة ({orders.filter(o => o.status === 'completed').length})
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl text-gray-900 mb-2">لا توجد طلبات</h3>
          <p className="text-gray-600">ابدئي بطلب خدمة جديدة الآن</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => {
            const serviceInfo = getServiceIcon(order.serviceType);
            const ServiceIconComponent = serviceInfo.Icon;
            
            return (
              <div 
                key={order.id} 
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-gray-200 transition-colors"
              >
                {/* Order Header */}
                <div className="p-5 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${serviceInfo.bg} rounded-xl flex items-center justify-center`}>
                        <ServiceIconComponent className={`w-6 h-6 ${serviceInfo.color}`} />
                      </div>
                      <div>
                        <h3 className="text-gray-900 mb-1">{getServiceName(order.serviceType)}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>{order.date}</span>
                          <span>•</span>
                          <Clock className="w-4 h-4" />
                          <span>{order.time}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </div>
                
                {/* Order Details */}
                <div className="p-5">
                  <div className="space-y-3 mb-5">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 mb-1">العنوان</p>
                          <p className="text-sm text-gray-900">{order.address}</p>
                        </div>
                      </div>
                    </div>
                    {order.details && (
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-start gap-3">
                          <MessageSquare className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-xs text-gray-500 mb-1">التفاصيل</p>
                            <p className="text-sm text-gray-900">{order.details}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">المبلغ الإجمالي</p>
                      <p className="text-2xl text-gray-900">{order.price} <span className="text-base">ر.س</span></p>
                    </div>
                    <div className="flex gap-2">
                      {order.status === 'completed' && (
                        <button 
                          onClick={() => onReorder(order)}
                          className="bg-purple-50 hover:bg-purple-100 text-purple-700 px-4 py-2 rounded-xl transition-colors flex items-center gap-2 text-sm border border-purple-200"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>إعادة الطلب</span>
                        </button>
                      )}
                      {(order.status === 'pending' || order.status === 'in-progress') && (
                        <button 
                          onClick={() => onTrackOrder && onTrackOrder(order)}
                          className="bg-gradient-to-l from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-4 py-2 rounded-xl transition-all flex items-center gap-2 text-sm"
                        >
                          <Eye className="w-4 h-4" />
                          <span>تتبع الطلب</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Summary Card */}
      {orders.length > 0 && (
        <div className="mt-6 bg-white border border-gray-100 rounded-2xl p-6">
          <h3 className="text-lg text-gray-900 mb-4">ملخص الطلبات</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-5 h-5 text-gray-600" />
                <p className="text-sm text-gray-600">إجمالي الطلبات</p>
              </div>
              <p className="text-3xl text-gray-900">{orders.length}</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-gray-600" />
                <p className="text-sm text-gray-600">إجمالي الإنفاق</p>
              </div>
              <p className="text-3xl text-gray-900">
                {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
              </p>
              <p className="text-xs text-gray-500 mt-1">ريال سعودي</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
