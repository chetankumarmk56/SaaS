
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Activity, Users, CreditCard, ArrowUpRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { subscriptionService } from '../services/subscriptions';
import type { Subscription } from '../services/subscriptions';
import { SaaSCharts } from '../components/SaaSCharts';
import { QuickAddTools } from '../components/QuickAddTools';

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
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
  const [advisor, setAdvisor] = useState<{ monthly_cost: number; yearly_cost: number; top_category: string | null; most_expensive_tool: string | null; recommendations: string[] }>({
    monthly_cost: 0,
    yearly_cost: 0,
    top_category: null,
    most_expensive_tool: null,
    recommendations: [],
  });
  const [trendData, setTrendData] = useState<{ month: string; cost: number }[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshDashboard = async () => {
    setLoading(true);
    try {
      const [analytics, subscriptions, insightsResponse, renewalsResponse, advisorResponse, spendingTrendResponse] = await Promise.all([
        subscriptionService.analytics(),
        subscriptionService.list(),
        subscriptionService.insights(),
        subscriptionService.upcomingRenewals(),
        subscriptionService.advisor(),
        subscriptionService.spendingTrend(),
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
      setAdvisor({
        monthly_cost: advisorResponse?.monthly_cost ?? 0,
        yearly_cost: advisorResponse?.yearly_cost ?? 0,
        top_category: advisorResponse?.top_category ?? null,
        most_expensive_tool: advisorResponse?.most_expensive_tool ?? null,
        recommendations: advisorResponse?.recommendations ?? [],
      });
      setTrendData(spendingTrendResponse ?? []);
    } catch (err) {
      console.error('Failed to load dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshDashboard();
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
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="max-w-7xl mx-auto px-6 py-8 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Welcome back, {user?.full_name || user?.email || 'User'}!
        </h1>
        <div className="flex justify-end mb-6">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow transition duration-300">
            New Project
          </button>
        </div>
      </div>

      <QuickAddTools onAddSuccess={refreshDashboard} />

      <dl className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, boxShadow: '0 20px 45px rgba(59, 130, 246, 0.25)' }}
            transition={{ duration: 0.3 }}
            className="backdrop-blur-md bg-white/70 dark:bg-gray-800/70 rounded-xl border border-white/20 dark:border-gray-700/40 p-6 shadow-lg hover:shadow-indigo-500/20 transition duration-300"
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-sm opacity-80">{item.name}</p>
                  <h3 className="text-xl font-semibold">{item.stat}</h3>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-green-200" aria-hidden="true" />
            </div>
          </motion.div>
        ))}
      </dl>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="backdrop-blur-md bg-white/70 dark:bg-gray-900/70 rounded-xl border border-white/20 dark:border-gray-700/40 shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Insights</h3>
          <div className="mt-3 space-y-2 text-gray-700 text-sm">
            <div className="flex justify-between border-b border-gray-100 py-2"><span>Most expensive tool</span><span className="font-semibold">{insights.most_expensive_tool || 'N/A'}</span></div>
            <div className="flex justify-between border-b border-gray-100 py-2"><span>Top category</span><span className="font-semibold">{insights.top_category || 'N/A'}</span></div>
            <div className="flex justify-between border-b border-gray-100 py-2"><span>Total Monthly Cost</span><span className="font-semibold">${(insights.monthly_cost ?? 0).toFixed(2)}</span></div>
            <div className="flex justify-between py-2"><span>Total Yearly Cost</span><span className="font-semibold">${(insights.yearly_cost ?? 0).toFixed(2)}</span></div>
          </div>
        </div>

        <div className="backdrop-blur-md bg-white/70 dark:bg-gray-900/70 rounded-xl border border-white/20 dark:border-gray-700/40 shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Subscription Charts</h3>
              <p className="text-sm text-gray-500">Click chart to expand analytics view.</p>
            </div>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.35 }} className="mt-3 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
            {subscriptions.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 p-4 text-center">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200">No subscriptions yet. Add your first SaaS tool to start tracking your costs.</p>
                <Link
                  to="/add-subscription"
                  className="mt-3 inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  Add Subscription
                </Link>
              </div>
            ) : (
              <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
                <SaaSCharts
                  subscriptions={subscriptions}
                  onCategoryClick={() => navigate('/analytics/category')}
                  onToolClick={() => navigate('/analytics/tools')}
                />
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Monthly Spending Trend</h3>
            <p className="text-sm text-gray-500">Track monthly SaaS spend over time.</p>
          </div>
        </div>
        {trendData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-gray-500">No spending history available yet.</div>
        ) : (
          <div className="h-80">
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: any) => `$${Number(value || 0).toFixed(2)}`} />
                <Line type="monotone" dataKey="cost" stroke="#6366F1" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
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

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
        <h3 className="text-lg font-semibold text-gray-900">AI Cost Advisor</h3>
        <p className="text-sm text-gray-500">Get personalized recommendations based on your current SaaS spend.</p>
        <div className="mt-3">
          <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-700 mb-2">
            <span className="px-2 py-1 rounded-full bg-indigo-100 text-indigo-700">Monthly: ${advisor.monthly_cost.toFixed(2)}</span>
            <span className="px-2 py-1 rounded-full bg-indigo-100 text-indigo-700">Yearly: ${advisor.yearly_cost.toFixed(2)}</span>
          </div>
          <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
            {advisor.recommendations.length > 0 ? (
              advisor.recommendations.map((rec) => <li key={rec}>{rec}</li>)
            ) : (
              <li>No advisor recommendations yet.</li>
            )}
          </ul>
        </div>
      </motion.div>

      <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }} className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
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
      </motion.div>
    </motion.div>
  );
};
