import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-brown-950 text-cream-50 hover:bg-brown-900',
  secondary: 'bg-cream-200 text-brown-950 hover:bg-cream-300',
  outline:
    'border-2 border-brown-950 text-brown-950 hover:bg-brown-950 hover:text-cream-50',
  ghost: 'text-brown-700 hover:text-brown-950 hover:bg-cream-200',
};

const sizes = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-8 py-3 text-base',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  disabled = false,
  ...rest
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center rounded-full font-medium
        transition-all duration-200 select-none
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `.trim()}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
