import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';
import { leadService } from '../../services/lead.service.js';
import { leadFormRules, budgetOptions } from '../../utils/validators.js';
import Button from '../ui/Button.jsx';

const LeadForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur' });

  const onSubmit = async (values) => {
    try {
      await leadService.submitLead(values);
      toast.success("Thanks! We'll be in touch shortly.");
      reset();
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Please try again.';
      toast.error(msg);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-bg-card backdrop-blur-xs border border-white/10 rounded-3xl p-6 md:p-8 space-y-5 max-w-lg w-full"
    >
      <div>
        <label className="text-sm text-white/70 mb-1.5 block">Name</label>
        <input
          {...register('name', leadFormRules.name)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm
            focus:outline-none focus:border-accent transition-colors"
          placeholder="Jane Doe"
        />
        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="text-sm text-white/70 mb-1.5 block">Email</label>
        <input
          {...register('email', leadFormRules.email)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm
            focus:outline-none focus:border-accent transition-colors"
          placeholder="jane@company.com"
        />
        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label className="text-sm text-white/70 mb-1.5 block">Budget Range</label>
        <select
          {...register('budget', leadFormRules.budget)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm
            focus:outline-none focus:border-accent transition-colors"
          defaultValue=""
        >
          <option value="" disabled>Select a range</option>
          {budgetOptions.map((b) => (
            <option key={b} value={b} className="bg-bg-soft">{b}</option>
          ))}
        </select>
        {errors.budget && <p className="text-red-400 text-xs mt-1">{errors.budget.message}</p>}
      </div>

      <div>
        <label className="text-sm text-white/70 mb-1.5 block">Message</label>
        <textarea
          {...register('message', leadFormRules.message)}
          rows={4}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm
            focus:outline-none focus:border-accent transition-colors resize-none"
          placeholder="Tell us about your project..."
        />
        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2">
        {isSubmitting ? 'Sending...' : (<>Send Message <Send className="w-4 h-4" /></>)}
      </Button>
    </motion.form>
  );
};

export default LeadForm;
