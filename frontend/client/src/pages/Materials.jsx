import { Search, Recycle } from "lucide-react";
import { useState } from "react";

import PageContainer from "../components/layout/PageContainer";
import Badge from "../components/ui/Badge";
import materials from "../data/materials";

export default function Materials() {
  const [search, setSearch] = useState("");

  const filtered = materials.filter((material) =>
    `${material.name} ${material.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <PageContainer
      eyebrow="Material Pantry"
      title="Know your materials."
      description="Explore packaging materials through barrier performance, mechanical behaviour and sustainability."
    >
      <div className="mb-8 flex max-w-xl items-center gap-3 rounded-full border border-[#dedbd0] bg-white px-5 py-3">
        <Search size={18} className="text-[#858176]" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search materials..."
          className="w-full bg-transparent outline-none"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((material) => (
          <div
            key={material.id}
            className="rounded-[28px] border border-[#dedbd0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#858176]">
                  {material.category}
                </p>

                <h2 className="mt-1 text-2xl font-black">
                  {material.name}
                </h2>
              </div>

              {material.recyclable && (
                <div className="rounded-full bg-[#E2EBCF] p-2 text-[#506b32]">
                  <Recycle size={17} />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Spec label="OTR" value={material.otr} />
              <Spec label="WVTR" value={material.wvtr} />
              <Spec
                label="Thickness"
                value={`${material.thickness} μm`}
              />
              <Spec
                label="Sustainability"
                value={`${material.sustainability}/100`}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {material.suitableFor.slice(0, 3).map((item) => (
                <Badge key={item} tone="neutral">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}

function Spec({ label, value }) {
  return (
    <div className="rounded-xl bg-[#f2efe6] p-3">
      <p className="text-[9px] font-bold uppercase tracking-wider text-[#858176]">
        {label}
      </p>

      <p className="mt-1 text-sm font-black">{value}</p>
    </div>
  );
}