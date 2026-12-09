import { ServiceType } from '../App';
import { Scissors, Palette, Sparkles, Check } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'haircut' as ServiceType,
      name: 'قص وتصفيف',
      description: 'قص شعر احترافي، تصفيف بالفير، سشوار وتسريحات خاصة',
      icon: Scissors,
      iconBg: 'bg-pink-50',
      iconColor: 'text-pink-600',
      borderColor: 'border-pink-100',
      hoverBorder: 'hover:border-pink-300',
      priceFrom: '120',
      features: ['قص احترافي', 'تصفيف بالفير', 'سشوار حراري', 'تسريحات خاصة']
    },
    {
      id: 'coloring' as ServiceType,
      name: 'صبغة وهايلايت',
      description: 'صبغة كاملة، هايلايت، أومبري، بالياج مع علاج للشعر',
      icon: Palette,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'border-purple-100',
      hoverBorder: 'hover:border-purple-300',
      priceFrom: '200',
      features: ['صبغة كاملة', 'هايلايت', 'أومبري', 'علاج للشعر']
    },
    {
      id: 'makeup' as ServiceType,
      name: 'مكياج وعناية',
      description: 'مكياج سهرة، مكياج عروس، عناية بالبشرة وتنظيف',
      icon: Sparkles,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      borderColor: 'border-amber-100',
      hoverBorder: 'hover:border-amber-300',
      priceFrom: '150',
      features: ['مكياج سهرة', 'مكياج عروس', 'عناية بالبشرة', 'تنظيف احترافي']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl text-gray-900 mb-2">اختاري خدمتك</h1>
        <p className="text-gray-600">خدمات احترافية في راحة منزلك</p>
      </div>

      {/* Services */}
      <div className="space-y-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className={`w-full bg-white border ${service.borderColor} ${service.hoverBorder} rounded-2xl p-6 transition-all text-right`}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 ${service.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-8 h-8 ${service.iconColor}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg text-gray-900 mb-1">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className={`${service.iconBg} rounded-lg px-3 py-2 flex items-center gap-2`}>
                    <div className={`w-4 h-4 ${service.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <Check className={`w-3 h-3 ${service.iconColor}`} strokeWidth={3} />
                    </div>
                    <p className="text-xs text-gray-700">{feature}</p>
                  </div>
                ))}
              </div>

              {/* Price */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 mb-1">تبدأ من</p>
                  <p className="text-2xl text-gray-900">{service.priceFrom} <span className="text-base">ر.س</span></p>
                </div>
                <div className={`${service.iconColor} text-sm`}>
                  احجزي الآن ←
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
