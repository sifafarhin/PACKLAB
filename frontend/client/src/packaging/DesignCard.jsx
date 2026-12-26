import { ArrowUpRight, Leaf } from "lucide-react";
import Badge from "../ui/Badge";

export default function DesignCard({ design }) {
  return (
    <div className="group rounded-[28px] border border-[#dedbd0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#8A867B]">
            Package Design
          </p>

          <h3 className="mt-1 text-xl font-black">
            {design.name}
          </h3>
        </div>

        <button className="rounded-full bg-[#f0eee6] p-2 transition group-hover:bg-[#17231D] group-hover:text-white">
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="mb-5 rounded-2xl bg-[#f3f0e8] p-5">
        <p className="text-sm font-bold">{design.material}</p>
        <p className="mt-1 text-xs text-[#7d796f]">
          {design.thickness} μm · OTR {design.otr}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge tone="green">
          {design.shelfLife} days
        </Badge>

        <Badge tone="teal">
          <Leaf size={12} className="mr-1" />
          {design.sustainability}
        </Badge>
      </div>
    </div>
  );
}