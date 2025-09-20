import React from 'react';

const Button = ({ children, fullWidth = false, smFullWidth = true, className, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const colorClasses = "bg-indigo-600 hover:bg-indigo-500 focus:ring-indigo-500";
  const disabledClasses = "disabled:bg-slate-400 disabled:cursor-not-allowed";
  const widthClasses = `${fullWidth ? 'w-full' : ''} ${smFullWidth ? 'sm:w-auto' : ''}`;

  return (
    <button
      className={`${baseClasses} ${colorClasses} ${disabledClasses} ${widthClasses} ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;