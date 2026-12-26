import { ArrowRight } from "lucide-react";

export default function Button({
  children,
  variant = "primary",
  icon = true,
  className = "",
  ...props
}) {
  const styles = {
    primary:
      "bg-[#17231D] text-white hover:bg-[#28372e]",
    secondary:
      "bg-white text-[#17231D] border border-[#d9d6ca] hover:bg-[#f1eee5]",
    green:
      "bg-[#8FAF62] text-[#17231D] hover:bg-[#9fbd73]",
    soft:
      "bg-[#E8E4D9] text-[#17231D] hover:bg-[#ddd8cb]",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}

      {icon && <ArrowRight size={16} />}
    </button>
  );
}