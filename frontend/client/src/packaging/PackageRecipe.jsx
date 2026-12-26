import Badge from "../components/ui/Badge";

export default function PackageRecipe({
  design = {
    material: "PET / PE Laminate",
    thickness: 80,
    otr: 4.8,
    wvtr: 2.1,
    sealability: "High",
    map: "Yes",
  },
}) {
  return (
    <div className="rounded-[28px] border border-[#dedbd0] bg-[#fffdf8] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#8FAF62]">
            Package Recipe
          </p>

          <h3 className="mt-1 text-2xl font-black">
            {design.material}
          </h3>
        </div>

        <Badge tone="green">Recommended</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <Spec label="Thickness" value={`${design.thickness} μm`} />
        <Spec label="OTR" value={`${design.otr} cc/m²/day`} />
        <Spec label="WVTR" value={`${design.wvtr} g/m²/day`} />
        <Spec label="Sealability" value={design.sealability} />
        <Spec label="MAP Suitable" value={design.map} />
      </div>
    </div>
  );
}

function Spec({ label, value }) {
  return (
    <div className="rounded-2xl bg-[#f2efe6] p-4">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#858176]">
        {label}
      </p>

      <p className="mt-1 text-sm font-black text-[#17231D]">
        {value}
      </p>
    </div>
  );
}