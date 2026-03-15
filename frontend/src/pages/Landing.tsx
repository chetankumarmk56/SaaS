import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero3DScene from '../components/Hero3DScene';

const features = [
  { emoji: '⚡', title: 'Instant Tracking', desc: 'See subscriptions and recurring costs in seconds.' },
  { emoji: '📈', title: 'Growth Insights', desc: 'Revenue, churn, and trend analytics for your team.' },
  { emoji: '🔒', title: 'Secure Access', desc: 'JWT login, strong passwords, and protected endpoints.' },
];

export const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      <div className="relative z-10 px-4 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs uppercase tracking-wider text-indigo-100 mb-4">Premium SaaS Insights</span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">Control your SaaS budget with confidence.</h1>
              <p className="mt-5 text-base sm:text-lg text-indigo-100 max-w-2xl">Track recurring subscriptions, predict renewals, and optimize spend with modern analytics.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/signup" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-indigo-700 font-semibold shadow-md hover:bg-indigo-100 transition">Start Free</Link>
                <Link to="/login" className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/30 text-white hover:bg-white/20 transition">Login</Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="h-[420px] rounded-3xl overflow-hidden border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md hidden md:block">
              <Hero3DScene />
            </motion.div>
          </div>

          <div className="mt-14 bg-white/10 border border-white/20 rounded-3xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-2xl p-4 bg-white/5 border border-white/10">
                  <div className="text-2xl">{feature.emoji}</div>
                  <h3 className="mt-2 text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-1 text-indigo-100 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
