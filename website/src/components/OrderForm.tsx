import { useState } from 'react';
import { ServiceType, Order } from '../App';
import { Scissors, Palette, Sparkles, Calendar, Clock, MapPin, FileText, DollarSign } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedServiceLevel, setSelectedServiceLevel] = useState<'basic' | 'premium' | 'deluxe'>('premium');
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    price: serviceType === 'haircut' ? 180 : serviceType === 'coloring' ? 300 : 250
  });

  const serviceName = 
    serviceType === 'haircut' ? 'قص وتصفيف شعر' : 
    serviceType === 'coloring' ? 'صبغة وهايلايت' : 
    'مكياج وعناية';

  const serviceIcon = 
    serviceType === 'haircut' ? Scissors : 
    serviceType === 'coloring' ? Palette : 
    Sparkles;

  const ServiceIcon = serviceIcon;

  const handleServiceLevelChange = (type: 'basic' | 'premium' | 'deluxe') => {
    setSelectedServiceLevel(type);
    let prices;
    if (serviceType === 'haircut') {
      prices = { basic: 120, premium: 180, deluxe: 250 };
    } else if (serviceType === 'coloring') {
      prices = { basic: 200, premium: 300, deluxe: 450 };
    } else {
      prices = { basic: 150, premium: 250, deluxe: 400 };
    }
    setFormData({ ...formData, price: prices[type] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  const iconBg = 
    serviceType === 'haircut' ? 'bg-pink-50' :
    serviceType === 'coloring' ? 'bg-purple-50' : 
    'bg-amber-50';

  const iconColor = 
    serviceType === 'haircut' ? 'text-pink-600' :
    serviceType === 'coloring' ? 'text-purple-600' : 
    'text-amber-600';

  return (
    <div className="p-6 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center`}>
            <ServiceIcon className={`w-6 h-6 ${iconColor}`} />
          </div>
          <h2 className="text-2xl text-gray-900">{serviceName}</h2>
        </div>
        <p className="text-gray-600 pr-15">املئي البيانات لإتمام الحجز</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Service Level */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <label className="block text-sm text-gray-700 mb-4">مستوى الخدمة</label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => handleServiceLevelChange('basic')}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedServiceLevel === 'basic'
                  ? `${iconColor.replace('text-', 'border-')} bg-gradient-to-br ${iconBg}`
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <p className={`text-sm mb-1 ${selectedServiceLevel === 'basic' ? iconColor : 'text-gray-900'}`}>أساسي</p>
              <p className={`text-xs ${selectedServiceLevel === 'basic' ? 'text-gray-700' : 'text-gray-500'}`}>
                {serviceType === 'haircut' ? '120' : serviceType === 'coloring' ? '200' : '150'} ر.س
              </p>
            </button>
            <button
              type="button"
              onClick={() => handleServiceLevelChange('premium')}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedServiceLevel === 'premium'
                  ? `${iconColor.replace('text-', 'border-')} bg-gradient-to-br ${iconBg}`
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <p className={`text-sm mb-1 ${selectedServiceLevel === 'premium' ? iconColor : 'text-gray-900'}`}>مميز</p>
              <p className={`text-xs ${selectedServiceLevel === 'premium' ? 'text-gray-700' : 'text-gray-500'}`}>
                {serviceType === 'haircut' ? '180' : serviceType === 'coloring' ? '300' : '250'} ر.س
              </p>
            </button>
            <button
              type="button"
              onClick={() => handleServiceLevelChange('deluxe')}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedServiceLevel === 'deluxe'
                  ? `${iconColor.replace('text-', 'border-')} bg-gradient-to-br ${iconBg}`
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <p className={`text-sm mb-1 ${selectedServiceLevel === 'deluxe' ? iconColor : 'text-gray-900'}`}>فاخر</p>
              <p className={`text-xs ${selectedServiceLevel === 'deluxe' ? 'text-gray-700' : 'text-gray-500'}`}>
                {serviceType === 'haircut' ? '250' : serviceType === 'coloring' ? '450' : '400'} ر.س
              </p>
            </button>
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <label className="block text-sm text-gray-700 mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              التاريخ
            </label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <label className="block text-sm text-gray-700 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              الوقت
            </label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>
        </div>

        {/* Address */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <label className="block text-sm text-gray-700 mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            العنوان
          </label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="أدخلي عنوانك بالتفصيل"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
          />
        </div>

        {/* Details */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <label className="block text-sm text-gray-700 mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-gray-500" />
            تفاصيل إضافية (اختياري)
          </label>
          <textarea
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            placeholder="أضيفي أي ملاحظات خاصة"
            rows={3}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors resize-none"
          />
        </div>

        {/* Price Summary */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">سعر الخدمة</span>
            <span className="text-gray-900">{formData.price} ر.س</span>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">ضريبة القيمة المضافة (15%)</span>
            <span className="text-gray-900">{(formData.price * 0.15).toFixed(2)} ر.س</span>
          </div>
          <div className="pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-gray-900">المجموع</span>
              <span className="text-2xl text-gray-900">{(formData.price * 1.15).toFixed(2)} ر.س</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <label className="block text-sm text-gray-700 mb-3 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-gray-500" />
            طريقة الدفع
          </label>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <p className="text-gray-900 text-sm">💵 الدفع نقداً عند الاستلام</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-4 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="py-3 px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="py-3 px-6 bg-gradient-to-l from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-xl transition-all"
          >
            تأكيد الحجز
          </button>
        </div>
      </form>
    </div>
  );
}
