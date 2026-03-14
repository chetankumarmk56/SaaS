
import { useAuth } from '../context/AuthContext';
import { Activity, Users, CreditCard, ArrowUpRight } from 'lucide-react';

export const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { name: 'Total Revenue', stat: '$71,897', icon: CreditCard },
    { name: 'Active Users', stat: '58.16%', icon: Users },
    { name: 'System Uptime', stat: '99.9%', icon: Activity },
  ];

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome back, {user?.full_name || user?.email || 'User'}!
        </h1>
        <div className="mt-4 sm:mt-0">
          <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition">
            New Project
          </button>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden border border-gray-100"
          >
            <dt>
              <div className="absolute bg-primary-500 rounded-md p-3">
                <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <p className="ml-16 text-sm font-medium text-gray-500 truncate">{item.name}</p>
            </dt>
            <dd className="ml-16 pb-6 flex items-baseline sm:pb-7">
              <p className="text-2xl font-semibold text-gray-900">{item.stat}</p>
              <p className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                <ArrowUpRight className="self-center flex-shrink-0 h-5 w-5 text-green-500" aria-hidden="true" />
                <span className="sr-only">Increased by</span>
                122
              </p>
            </dd>
          </div>
        ))}
      </dl>
      
      <div className="bg-white shadow rounded-lg md:p-6 p-4 border border-gray-100">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
        <div className="border-4 border-dashed border-gray-100 rounded-lg h-64 flex items-center justify-center text-gray-400">
          Real-time charts and lists go here
        </div>
      </div>
    </div>
  );
};
