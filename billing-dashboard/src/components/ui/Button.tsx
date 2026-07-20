type ButtonProps = {
  title: string;
  onClick?: () => void;
  className?: string;
};

function Button({ title, onClick, className }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 ${className}`}
    >
      {title}
    </button>
  );
}

export default Button;