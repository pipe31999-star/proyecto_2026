import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon: ReactNode;
  color: 'blue' | 'green' | 'red' | 'orange' | 'purple' | 'yellow';
}

export default function StatCard({ label, value, icon, color }: StatCardProps) {
  const colorClasses = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-600', number: 'text-blue-600' },
    green: { bg: 'bg-green-100', text: 'text-green-600', number: 'text-green-600' },
    red: { bg: 'bg-red-100', text: 'text-red-600', number: 'text-red-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-600', number: 'text-orange-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600', number: 'text-purple-600' },
    yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', number: 'text-yellow-600' },
  };

  const c = colorClasses[color];

  return (
    <>
      <style>{`
        @keyframes liftUp {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-4px); }
        }
        @keyframes countUp {
          from { opacity: 0.7; }
          to { opacity: 1; }
        }
        @keyframes iconPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.9; }
        }
        .stat-card {
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .stat-card:hover {
          animation: liftUp 0.4s ease-out forwards;
        }
        .stat-value {
          animation: countUp 0.6s ease-out;
        }
        .stat-icon:hover {
          animation: iconPulse 0.6s ease-in-out;
        }
      `}</style>
      <div className="stat-card bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-xl hover:border-blue-200 cursor-default">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{label}</p>
            <p className={`stat-value text-4xl font-bold ${c.number}`}>{value}</p>
          </div>
          <div className={`stat-icon ${c.bg} p-3 rounded-lg transition-transform duration-300`}>
            <div className={`${c.text}`}>{icon}</div>
          </div>
        </div>
      </div>
    </>
  );
}
