import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, icon: Icon, className = '', ...rest },
  ref
) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-brown-700">{label}</label>
      )}

      <div className="relative">
        {Icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brown-400 pointer-events-none">
            <Icon size={18} />
          </span>
        )}

        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-xl border bg-cream-50
            outline-none transition
            ${Icon ? 'pl-10' : ''}
            ${
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                : 'border-brown-200 focus:border-brown-500 focus:ring-2 focus:ring-brown-200'
            }
          `.trim()}
          {...rest}
        />
      </div>

      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
});

export default Input;
