import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import type { Subscription } from '../services/subscriptions';

const COLORS = ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'];

interface SaaSChartsProps {
  subscriptions: Subscription[];
  onCategoryClick?: () => void;
  onToolClick?: () => void;
}

export const SaaSCharts = ({ subscriptions, onCategoryClick, onToolClick }: SaaSChartsProps) => {
  const categoryMap = new Map<string, number>();
  const toolMap = new Map<string, number>();

  subscriptions.forEach((subscription) => {
    const category = subscription.category?.trim() || 'Uncategorized';
    categoryMap.set(category, (categoryMap.get(category) || 0) + (subscription.price || 0));
    const tool = subscription.tool_name?.trim() || 'Unknown Tool';
    toolMap.set(tool, (toolMap.get(tool) || 0) + (subscription.price || 0));
  });

  const categoryData = Array.from(categoryMap, ([name, value]) => ({ name, value }));
  const toolCostData = Array.from(toolMap, ([tool, cost]) => ({ tool, cost }));

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div
        onClick={onCategoryClick}
        className={`bg-white rounded-xl shadow-md p-4 transition ${onCategoryClick ? 'cursor-pointer hover:scale-[1.02] hover:shadow-lg' : ''}`}
      >
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Category Spending</h3>
          <p className="text-xs text-gray-500">Spending by category</p>
        </div>
        {categoryData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-gray-400">No category data available</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label style={{ fontSize: 12 }}>
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => `$${Number(value || 0).toFixed(2)}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div
        onClick={onToolClick}
        className={`bg-white rounded-xl shadow-md p-4 transition ${onToolClick ? 'cursor-pointer hover:scale-[1.02] hover:shadow-lg' : ''}`}
      >
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Tool Spending (Monthly)</h3>
          <p className="text-xs text-gray-500">Spending by tool</p>
        </div>
        {toolCostData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-gray-400">No tool data available</div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={toolCostData} margin={{ top: 10, right: 5, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="tool" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip formatter={(value: any) => `$${Number(value || 0).toFixed(2)}`} />
              <Legend />
              <Bar dataKey="cost" fill="#6366F1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
