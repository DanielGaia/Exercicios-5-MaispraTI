const variants = {
  solid: 'bg-primary text-white hover:bg-red-700',
  outline: 'border border-primary text-primary hover:bg-primary hover:text-white',
  ghost: 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800',
};

const Button = ({ children, variant = 'solid', ...props }) => (
  <button
    className={`mt-3 px-4 py-2 rounded-full font-semibold transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary ${variants[variant]}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;