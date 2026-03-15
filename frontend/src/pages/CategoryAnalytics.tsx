import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { subscriptionService } from '../services/subscriptions';
import type { Subscription } from '../services/subscriptions';

const COLORS = ['#6366F1', '#22C55E', '#F59E0B', '#EF4444', '#3B82F6', '#A855F7', '#06B6D4'];

export const CategoryAnalytics = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await subscriptionService.list();
        setSubscriptions(data ?? []);
      } catch (err) {
        console.error('Failed to load subscriptions', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const categoryMap = new Map<string, number>();
  subscriptions.forEach((s) => {
    const category = s.category?.trim() || 'Uncategorized';
    categoryMap.set(category, (categoryMap.get(category) || 0) + (s.price || 0));
  });
  const categoryData = Array.from(categoryMap, ([name, value]) => ({ name, value }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:bg-gray-100 transition"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-semibold mb-4">Category Spending Analytics</h1>
      <p className="text-sm text-gray-500 mb-6">View spending by category with a breakdown table.</p>

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        {loading ? (
          <div className="h-72 flex items-center justify-center text-gray-400">Loading charts...</div>
        ) : categoryData.length === 0 ? (
          <div className="h-72 flex items-center justify-center text-gray-400">No category data available.</div>
        ) : (
          <ResponsiveContainer width="100%" height={450}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={120}
                label={{ fill: '#111827', fontSize: 14 }}
              >
                {categoryData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: any) => `$${Number(value || 0).toFixed(2)}`}
                contentStyle={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e5e7eb' }}
              />
              <Legend wrapperStyle={{ fontSize: '14px', paddingTop: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-3">Category Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="table-auto w-full text-left">
            <thead className="text-gray-700 text-sm uppercase tracking-wide border-b border-gray-200">
              <tr>
                <th className="py-2">Category</th>
                <th className="py-2">Total Cost</th>
                <th className="py-2">Percentage</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {categoryData.map((row) => {
                const total = categoryData.reduce((sum, item) => sum + item.value, 0);
                const percent = total ? ((row.value / total) * 100).toFixed(1) : '0.0';
                return (
                  <tr key={row.name} className="hover:bg-gray-50 transition">
                    <td className="py-2">{row.name}</td>
                    <td className="py-2">${row.value.toFixed(2)}</td>
                    <td className="py-2">{percent}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
