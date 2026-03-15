import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, CartesianGrid } from 'recharts';
import { subscriptionService } from '../services/subscriptions';
import type { Subscription } from '../services/subscriptions';

const COLORS = ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'];

export const AnalyticsPage = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await subscriptionService.list();
        setSubscriptions(data ?? []);
      } catch (error) {
        console.error('Could not load subscriptions for analytics', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const categoryTotals = new Map<string, number>();
  let overallTotal = 0;

  subscriptions.forEach((sub) => {
    const category = sub.category?.trim() || 'Uncategorized';
    const price = Number(sub.price ?? 0);
    categoryTotals.set(category, (categoryTotals.get(category) || 0) + price);
    overallTotal += price;
  });

  const categoryData = Array.from(categoryTotals, ([name, total]) => ({ name, total }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-gray-900">Category Spending Analytics</h1>
        <p className="text-sm text-gray-500">Detailed charts and spending table for your SaaS categories.</p>
      </div>

      {loading ? (
        <div className="rounded-xl bg-white p-6 shadow-md">
          <p className="text-gray-500">Loading analytics...</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Category Distribution</h2>
                <p className="text-sm text-gray-500">Click on any category legend item for details.</p>
              </div>
            </div>
            {categoryData.length === 0 ? (
              <div className="h-72 flex items-center justify-center text-gray-400">No category spend data yet.</div>
            ) : (
              <ResponsiveContainer width="100%" height={450}>
                <PieChart>
                  <Pie data={categoryData} dataKey="total" nameKey="name" cx="50%" cy="50%" outerRadius={160} label>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => `$${Number(value || 0).toFixed(2)}`} />
                  <Legend />
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Category Cost Table</h3>
            <div className="overflow-x-auto">
              <table className="table-auto w-full text-left">
                <thead className="text-sm text-gray-500 uppercase border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2">Category</th>
                    <th className="px-3 py-2">Total Cost</th>
                    <th className="px-3 py-2">Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryData.length === 0 ? (
                    <tr>
                      <td className="px-3 py-3 text-gray-500" colSpan={3}>No category data yet.</td>
                    </tr>
                  ) : (
                    categoryData.map((entry) => {
                      const percentage = overallTotal > 0 ? (entry.total / overallTotal) * 100 : 0;
                      return (
                        <tr key={entry.name} className="hover:bg-gray-50 transition">
                          <td className="px-3 py-2 font-medium text-gray-700">{entry.name}</td>
                          <td className="px-3 py-2 text-gray-700">${entry.total.toFixed(2)}</td>
                          <td className="px-3 py-2 text-gray-700">{percentage.toFixed(1)}%</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};