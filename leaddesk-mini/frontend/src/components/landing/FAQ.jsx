import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'How are leads stored?', a: 'Every submission is validated and stored in MongoDB with a status, timestamps, and full contact details.' },
  { q: 'Is the admin dashboard secure?', a: 'Yes — access requires a JWT issued at login, and passwords are hashed with bcrypt before storage.' },
  { q: 'Can I filter and search leads?', a: 'The dashboard supports search by name/email, filtering by status, and pagination out of the box.' },
];

const FAQItem = ({ item, isOpen, onClick }) => (
  <div className="border-b border-white/10 py-5">
    <button onClick={onClick} className="flex justify-between items-center w-full text-left">
      <span className="font-medium">{item.q}</span>
      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
    </button>
    {isOpen && <p className="text-white/50 text-sm mt-3 leading-relaxed">{item.a}</p>}
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="px-6 md:px-16 py-24 max-w-3xl mx-auto">
      <h2 className="font-display text-3xl font-semibold text-center mb-12">Frequently asked questions</h2>
      {faqs.map((item, i) => (
        <FAQItem key={item.q} item={item} isOpen={openIndex === i} onClick={() => setOpenIndex(openIndex === i ? -1 : i)} />
      ))}
    </section>
  );
};

export default FAQ;
