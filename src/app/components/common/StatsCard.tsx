import { TrendingUp, TrendingDown } from 'lucide-react';
import { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative';
  icon: ReactNode;
  iconBg: string;
  iconColor: string;
  gradientFrom: string;
  gradientTo: string;
}

export function StatsCard({
  title,
  value,
  change,
  changeType = 'positive',
  icon,
  iconBg,
  iconColor,
  gradientFrom,
  gradientTo
}: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden relative">
      {/* Decorative gradient circle */}
      <div 
        className="absolute -top-12 -right-12 w-24 h-24 rounded-full opacity-5"
        style={{ background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)` }}
      />
      
      <div className="p-5 relative">
        {/* Icon */}
        <div className={`w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center mb-3`}>
          <div className={iconColor}>
            {icon}
          </div>
        </div>

        {/* Title */}
        <p className="text-xs text-gray-600 mb-1">{title}</p>

        {/* Value */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{value}</h3>

        {/* Change */}
        {change && (
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${
              changeType === 'positive' ? 'bg-green-50' : 'bg-red-50'
            }`}>
              {changeType === 'positive' ? (
                <TrendingUp className={`w-3 h-3 ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`} />
              ) : (
                <TrendingDown className={`w-3 h-3 ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`} />
              )}
              <span className={`text-xs font-semibold ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                {change}
              </span>
            </div>
            <span className="text-xs text-gray-500">vs last month</span>
          </div>
        )}
      </div>
    </div>
  );
}