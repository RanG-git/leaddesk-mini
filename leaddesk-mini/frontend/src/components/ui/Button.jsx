const variants = {
  primary: 'bg-accent hover:bg-accent-soft text-white shadow-glow',
  ghost: 'bg-white/5 hover:bg-white/10 text-white border border-white/10',
  danger: 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20',
};

const Button = ({ children, variant = 'primary', className = '', disabled, ...props }) => (
  <button
    disabled={disabled}
    className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200
      disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
