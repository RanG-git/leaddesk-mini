import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  { name: 'Aditi R.', role: 'Founder, Studio Loop', quote: 'We stopped losing leads in our inbox. Everything lives in one place now.' },
  { name: 'Marcus T.', role: 'Sales Lead, Northbeam', quote: 'The status pipeline alone saved our team hours every week.' },
  { name: 'Priya S.', role: 'Ops Manager, Verto', quote: 'Simple enough for our whole team to use on day one.' },
];

const Testimonials = () => (
  <section className="px-6 md:px-16 py-24">
    <div className="max-w-7xl mx-auto">
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-center mb-16">
        Loved by teams that hate lost leads
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-bg-card border border-white/10 rounded-2xl p-8"
          >
            <Quote className="w-6 h-6 text-accent/50 mb-4" />
            <p className="text-white/70 text-sm mb-6 leading-relaxed">"{t.quote}"</p>
            <p className="font-medium text-sm">{t.name}</p>
            <p className="text-white/40 text-xs">{t.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
