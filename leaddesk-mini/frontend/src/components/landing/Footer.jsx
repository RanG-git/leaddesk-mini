const Footer = () => (
  <footer className="px-6 md:px-16 py-10 border-t border-white/10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
      <p>&copy; {new Date().getFullYear()} LeadDesk Mini. All rights reserved.</p>
      <p>
        Built for Digital Heroes Training Task —{' '}
        <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer" className="text-accent-glow hover:underline">
          digitalheroesco.com
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
