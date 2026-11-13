const variants = {
  discount: 'bg-red-500 text-white',
  new: 'bg-gold-400 text-brown-950',
  bestseller: 'bg-brown-950 text-cream-50',
};

export default function Badge({ variant = 'new', children, className = '' }) {
  return (
    <span
      className={`
        inline-block text-xs font-bold px-2 py-0.5 rounded-full
        uppercase tracking-wide
        ${variants[variant]}
        ${className}
      `.trim()}
    >
      {children}
    </span>
  );
}
