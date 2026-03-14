import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { subscriptionService } from '../services/subscriptions';
import type { Subscription } from '../services/subscriptions';

export const Subscriptions = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSubscriptions = async () => {
    setLoading(true);
    try {
      const data = await subscriptionService.list();
      setSubscriptions(data);
      setError(null);
    } catch (err) {
      setError('Unable to load subscriptions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await subscriptionService.delete(id);
      setSubscriptions((prev) => prev.filter((s) => s.id !== id));
    } catch {
      setError('Unable to delete subscription');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Subscriptions</h1>
          <p className="mt-1 text-sm text-gray-500">Track your SaaS subscriptions and billing.</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
        {error && <div className="text-red-600 mb-3">{error}</div>}
        {loading ? (
          <div className="text-gray-500">Loading subscriptions...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tool Name</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Billing Cycle</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {subscriptions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600">You have not added any tools yet.</p>
                        <Link
                          to="/add-subscription"
                          className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                        >
                          Add Subscription
                        </Link>
                      </div>
                    </td>
                  </tr>
                ) : (
                  subscriptions.map((subscription) => (
                    <tr key={subscription.id}>
                      <td className="px-4 py-3 text-sm text-gray-700">{subscription.tool_name}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">${subscription.price.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{subscription.billing_cycle}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{subscription.category || 'N/A'}</td>
                      <td className="px-4 py-3 text-sm text-center">
                        <button
                          onClick={() => handleDelete(subscription.id)}
                          className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
