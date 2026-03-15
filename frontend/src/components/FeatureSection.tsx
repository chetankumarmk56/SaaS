import { motion } from 'framer-motion';
import { CheckCircle, BarChart3, Bell, Shield, TrendingUp } from 'lucide-react';

const featureList = [
  {
    icon: <CheckCircle className="h-6 w-6 text-indigo-600" />, 
    title: 'SaaS Subscription Tracking',
    desc: 'Know exactly what you pay each month with real time subscription data.',
  },
  {
    icon: <BarChart3 className="h-6 w-6 text-indigo-600" />, 
    title: 'Spending Analytics Dashboard',
    desc: 'Analyze your SaaS spend by service, category, and renewal risk.',
  },
  {
    icon: <TrendingUp className="h-6 w-6 text-indigo-600" />, 
    title: 'Smart Insights & Recommendations',
    desc: 'Get data-backed optimization suggestions to reduce SaaS waste.',
  },
  {
    icon: <Bell className="h-6 w-6 text-indigo-600" />, 
    title: 'Renewal Reminders',
    desc: 'Never miss a renewal with proactive notifications and alert cards.',
  },
  {
    icon: <Shield className="h-6 w-6 text-indigo-600" />, 
    title: 'Beautiful Charts & Reports',
    desc: 'Turn raw data into visual reports, growth trends, and budget forecasts.',
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const FeatureSection = () => {
  return (
    <section className="relative overflow-hidden py-16">
      <div className="pointer-events-none absolute -left-16 top-16 h-72 w-72 rounded-full bg-violet-400 opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-36 h-72 w-72 rounded-full bg-pink-400 opacity-15 blur-3xl" />
      <div className="pointer-events-none absolute -left-8 bottom-24 h-64 w-64 rounded-full bg-cyan-400 opacity-20 blur-3xl" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-500">Built for modern SaaS teams</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Everything teams need to manage SaaS spend.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">Powerful controls, clear insights, and automation to stay on budget.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featureList.map((feature, idx) => (
            <motion.div
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-white/90 p-6 shadow-lg backdrop-blur-md transition hover:scale-[1.03] hover:shadow-xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={cardVariant}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
