
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, Users, CreditCard, ArrowUpRight } from 'lucide-react';
import { subscriptionService } from '../services/subscriptions';
import type { Subscription } from '../services/subscriptions';
import { SaaSCharts } from '../components/SaaSCharts';

export const Dashboard = () => {
  const { user } = useAuth();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [stats, setStats] = useState([
    { name: 'Total Monthly Cost', stat: '$0.00', icon: CreditCard },
    { name: 'Total Yearly Cost', stat: '$0.00', icon: Users },
    { name: 'Total Tools', stat: '0', icon: Activity },
  ]);
  const [insights, setInsights] = useState<{ most_expensive_tool: string | null; top_category: string | null; monthly_cost: number; yearly_cost: number; total_tools: number; recommendations: string[]; }>({
    most_expensive_tool: null,
    top_category: null,
    monthly_cost: 0,
    yearly_cost: 0,
    total_tools: 0,
    recommendations: [],
  });
  const [renewals, setRenewals] = useState<{ tool_name: string; renewal_date: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [analytics, subscriptions, insightsResponse, renewalsResponse] = await Promise.all([
          subscriptionService.analytics(),
          subscriptionService.list(),
          subscriptionService.insights(),
          subscriptionService.upcomingRenewals(),
        ]);

        const monthlyCost = analytics?.total_monthly_cost ?? 0;
        const yearlyCost = analytics?.total_yearly_cost ?? 0;
        const totalTools = analytics?.number_of_tools ?? 0;

        setStats([
          { name: 'Total Monthly Cost', stat: `$${monthlyCost.toFixed(2)}`, icon: CreditCard },
          { name: 'Total Yearly Cost', stat: `$${yearlyCost.toFixed(2)}`, icon: Users },
          { name: 'Total Tools', stat: `${totalTools}`, icon: Activity },
        ]);

        setSubscriptions(subscriptions ?? []);
        setInsights({
          most_expensive_tool: insightsResponse?.most_expensive_tool ?? null,
          top_category: insightsResponse?.top_category ?? null,
          monthly_cost: insightsResponse?.monthly_cost ?? 0,
          yearly_cost: insightsResponse?.yearly_cost ?? 0,
          total_tools: insightsResponse?.total_tools ?? 0,
          recommendations: insightsResponse?.recommendations ?? [],
        });
        setRenewals(renewalsResponse ?? []);
      } catch (error) {
        console.error('Failed to load dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);


  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-2/5 rounded-md bg-gray-200 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-28 rounded-lg bg-white border border-gray-200 p-4 shadow-sm animate-pulse" />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="h-48 rounded-xl bg-white border border-gray-200 p-4 shadow-sm animate-pulse" />
          <div className="h-48 rounded-xl bg-white border border-gray-200 p-4 shadow-sm animate-pulse" />
        </div>
        <div className="h-40 rounded-xl bg-white border border-gray-200 p-4 shadow-sm animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome back, {user?.full_name || user?.email || 'User'}!
        </h1>
        <div className="mt-4 sm:mt-0">
          <button className="inline-flex items-censter px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition">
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

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="bg-white shadow rounded-xl border border-gray-200 p-4">
          <h3 className="text-lg font-semibold text-gray-900">Insights</h3>
          <div className="mt-3 space-y-2 text-gray-700 text-sm">
            <div className="flex justify-between border-b border-gray-100 py-2"><span>Most expensive tool</span><span className="font-semibold">{insights.most_expensive_tool || 'N/A'}</span></div>
            <div className="flex justify-between border-b border-gray-100 py-2"><span>Top category</span><span className="font-semibold">{insights.top_category || 'N/A'}</span></div>
            <div className="flex justify-between border-b border-gray-100 py-2"><span>Total Monthly Cost</span><span className="font-semibold">${(insights.monthly_cost ?? 0).toFixed(2)}</span></div>
            <div className="flex justify-between py-2"><span>Total Yearly Cost</span><span className="font-semibold">${(insights.yearly_cost ?? 0).toFixed(2)}</span></div>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl border border-gray-200 p-4">
          <h3 className="text-lg font-semibold text-gray-900">Subscription Charts</h3>
          <div className="mt-3">
            {subscriptions.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-200 bg-gray-50 p-4 text-center">
                <p className="text-sm font-medium text-gray-700">No subscriptions yet. Add your first SaaS tool to start tracking your costs.</p>
                <Link
                  to="/add-subscription"
                  className="mt-3 inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                >
                  Add Subscription
                </Link>
              </div>
            ) : (
              <SaaSCharts subscriptions={subscriptions} />
            )}
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Smart Insights</h3>
            <p className="text-sm text-gray-500">Get recommendations from your spending patterns.</p>
          </div>
        </div>
        <ul className="mt-3 list-disc list-inside text-gray-700 space-y-2 text-sm">
          {insights.recommendations.length > 0 ? (
            insights.recommendations.map((recommendation) => (
              <li key={recommendation}>{recommendation}</li>
            ))
          ) : (
            <li>No smart recommendations yet.</li>
          )}
        </ul>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Renewals</h3>
            <p className="text-sm text-gray-500">Never miss a subscription renewal date.</p>
          </div>
        </div>
        {renewals.length > 0 ? (
          <ul className="mt-3 space-y-2 text-gray-700 text-sm">
            {renewals.map((renewal) => (
              <li key={`${renewal.tool_name}-${renewal.renewal_date}`} className="border border-gray-100 p-2 rounded-md flex justify-between items-center">
                <span className="font-medium">{renewal.tool_name}</span>
                <span className="text-gray-500">{new Date(renewal.renewal_date).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-gray-500">No upcoming renewals in the next 30 days.</p>
        )}
      </div>
    </div>
  );
};
