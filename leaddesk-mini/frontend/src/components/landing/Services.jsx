import { motion } from 'framer-motion';
import { Target, LineChart, ShieldCheck } from 'lucide-react';

const services = [
  { icon: Target, title: 'Lead Capture', desc: 'A polished, high-converting form that turns visitors into qualified leads.' },
  { icon: LineChart, title: 'Pipeline Tracking', desc: 'Track every lead from New to Contacted to Closed in one dashboard.' },
  { icon: ShieldCheck, title: 'Secure by Design', desc: 'JWT-authenticated admin access with hashed credentials, end to end.' },
];

const Services = () => (
  <section className="px-6 md:px-16 py-24">
    <div className="max-w-7xl mx-auto">
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-center mb-4">
        Everything you need to manage leads
      </h2>
      <p className="text-white/50 text-center mb-16 max-w-xl mx-auto">
        Built to be simple for your visitors and powerful for your team.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-bg-card border border-white/10 rounded-2xl p-8 hover:border-accent/40 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
              <s.icon className="w-6 h-6 text-accent-glow" />
            </div>
            <h3 className="font-display text-lg font-medium mb-2">{s.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
