import { Link, NavLink } from "react-router-dom";
import { Sparkles } from "lucide-react";

const links = [
  { name: "Studio", path: "/studio" },
  { name: "Materials", path: "/materials" },
  { name: "Test Kitchen", path: "/simulator" },
  { name: "Journal", path: "/history" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dedbd0] bg-[#F7F4EC]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="group">
          <div className="text-xl font-black tracking-[-0.04em]">
            PACK<span className="text-[#8FAF62]">LAB</span>
          </div>

          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#858176]">
            Food Packaging Intelligence
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-[#dedbd0] bg-white/70 p-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#17231D] text-white"
                    : "text-[#69665c] hover:bg-[#eeeae0]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/studio"
          className="hidden items-center gap-2 rounded-full bg-[#E2EBCF] px-4 py-2 text-sm font-bold text-[#4f6832] sm:flex"
        >
          <Sparkles size={15} />
          Enter Lab
        </Link>
      </div>
    </header>
  );
}