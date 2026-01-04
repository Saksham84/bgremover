import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div 
      className="bg-white rounded-2xl p-8 text-center transition-all hover:scale-105 hover:shadow-lg"
      style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)' }}
    >
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
