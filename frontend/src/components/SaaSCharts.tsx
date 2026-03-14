import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import type { Subscription } from '../services/subscriptions';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#2dd4bf'];

interface SaaSChartsProps {
  subscriptions: Subscription[];
}

export const SaaSCharts = ({ subscriptions }: SaaSChartsProps) => {
  const categoryMap = new Map<string, number>();
  const toolMap = new Map<string, number>();

  subscriptions.forEach((subscription) => {
    const category = subscription.category || 'Uncategorized';
    categoryMap.set(category, (categoryMap.get(category) || 0) + subscription.price);
    toolMap.set(subscription.tool_name, (toolMap.get(subscription.tool_name) || 0) + subscription.price);
  });

  const categoryData = Array.from(categoryMap, ([name, value]) => ({ name, value }));
  const toolData = Array.from(toolMap, ([tool_name, price]) => ({ tool_name, price }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Category Spending</h3>
            <p className="text-xs text-gray-500">Spending by subscription category</p>
          </div>
        </div>
        {categoryData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-gray-400">No data available</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie dataKey="value" data={categoryData} cx="50%" cy="50%" outerRadius={100} label>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `$${Number(value || 0).toFixed(2)}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Tool Cost (Monthly)</h3>
            <p className="text-xs text-gray-500">Monthly cost by tool</p>
          </div>
        </div>
        {toolData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-gray-400">No data available</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={toolData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tool_name" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip formatter={(value: any) => `$${Number(value || 0).toFixed(2)}`} />
              <Legend />
              <Bar dataKey="price" fill="#6366f1" name="Monthly Cost" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
