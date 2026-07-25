import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const points = [
  'Real-time lead capture with instant validation',
  'Role-protected admin dashboard, no shared passwords',
  'Full audit trail via createdAt / updatedAt timestamps',
  'Built on a stack that scales — MongoDB, Node, React',
];

const WhyChooseUs = () => (
  <section className="px-6 md:px-16 py-24 bg-bg-soft/50">
    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
          Why teams choose LeadDesk
        </h2>
        <p className="text-white/50 mb-8">
          Most lead forms end at "email sent." LeadDesk turns that email into
          a structured, trackable record your whole team can act on.
        </p>
      </div>
      <div className="space-y-4">
        {points.map((point, i) => (
          <motion.div
            key={point}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-accent-glow shrink-0 mt-0.5" />
            <p className="text-white/80 text-sm">{point}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
