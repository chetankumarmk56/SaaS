import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { subscriptionService } from '../services/subscriptions';
import type { Subscription } from '../services/subscriptions';

export const ToolAnalytics = () => {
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

  const toolMap = new Map<string, number>();
  subscriptions.forEach((s) => {
    const tool = s.tool_name?.trim() || 'Unknown Tool';
    toolMap.set(tool, (toolMap.get(tool) || 0) + (s.price || 0));
  });
  const toolCostData = Array.from(toolMap, ([tool, cost]) => ({ tool, cost }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:bg-gray-100 transition"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-semibold mb-4">Tool Spending Analytics</h1>
      <p className="text-sm text-gray-500 mb-6">Detailed tool-level spending analysis.</p>

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        {loading ? (
          <div className="h-72 flex items-center justify-center text-gray-400">Loading charts...</div>
        ) : toolCostData.length === 0 ? (
          <div className="h-72 flex items-center justify-center text-gray-400">No tool data available.</div>
        ) : (
          <ResponsiveContainer width="100%" height={450}>
            <BarChart data={toolCostData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
              <XAxis dataKey="tool" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip
                formatter={(value: any) => `$${Number(value || 0).toFixed(2)}`}
                contentStyle={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e5e7eb' }}
              />
              <Legend wrapperStyle={{ fontSize: '14px', paddingTop: '10px' }} />
              <Bar dataKey="cost" fill="#6366F1" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-3">Tool Cost Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="table-auto w-full text-left">
            <thead className="text-gray-700 text-sm uppercase tracking-wide border-b border-gray-200">
              <tr>
                <th className="py-2">Tool</th>
                <th className="py-2">Monthly Cost</th>
                <th className="py-2">Category</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {subscriptions.map((sub) => (
                <tr key={`${sub.id}-${sub.tool_name}`} className="hover:bg-gray-50 transition">
                  <td className="py-2">{sub.tool_name || 'Unknown Tool'}</td>
                  <td className="py-2">${(sub.price ?? 0).toFixed(2)}</td>
                  <td className="py-2">{sub.category || 'Uncategorized'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
