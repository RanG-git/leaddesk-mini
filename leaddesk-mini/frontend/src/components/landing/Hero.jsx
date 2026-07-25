import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import LeadForm from '../forms/LeadForm.jsx';

const Hero = () => (
  <section className="relative min-h-screen flex items-center px-6 md:px-16 pt-32 pb-20 overflow-hidden">
    <div className="absolute inset-0 -z-10">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />
    </div>

    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-accent-glow mb-6">
          <Sparkles className="w-3.5 h-3.5" /> Trusted lead management, simplified
        </span>
        <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.1] mb-6">
          Turn every inquiry into a
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">
            closed opportunity
          </span>
        </h1>
        <p className="text-white/60 text-lg mb-8 max-w-lg">
          LeadDesk Mini captures, organizes, and tracks every lead from first
          contact to closed deal — so nothing falls through the cracks.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-soft transition-colors px-6 py-3 rounded-xl font-medium shadow-glow"
        >
          Get Started <ArrowRight className="w-4 h-4" />
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex justify-center lg:justify-end"
      >
        <div className="animate-float">
          <LeadForm />
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
