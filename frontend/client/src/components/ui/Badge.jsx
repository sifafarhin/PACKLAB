export default function Badge({
  children,
  tone = "green",
  className = "",
}) {
  const tones = {
    green: "bg-[#E2EBCF] text-[#506b32]",
    apricot: "bg-[#F5DFCB] text-[#955B2E]",
    berry: "bg-[#F0D9DC] text-[#8D4149]",
    teal: "bg-[#D8EAE7] text-[#477A74]",
    dark: "bg-[#17231D] text-white",
    neutral: "bg-[#E8E5DC] text-[#626056]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}