import {
  Droplets,
  Gauge,
  Thermometer,
  Wind,
} from "lucide-react";

export default function FoodPassport({ food = {} }) {
  const name = food.name || "Unknown food";
  const moisture = food.moisture ?? "—";
  const ph = food.ph ?? "—";
  const respiration = food.respiration || "—";
  const temperature = food.temperature ?? "—";
  const humidity = food.humidity ?? "—";

  return (
    <div className="rounded-[28px] bg-[#17231D] p-6 text-white">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A9BE87]">
            Food Passport
          </p>

          <h3 className="mt-1 text-2xl font-black">
            {name}
          </h3>
        </div>

        <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
          Fresh Produce
        </div>

      </div>

      {/* Food metrics */}
      <div className="grid grid-cols-2 gap-3">

        <Metric
          icon={Droplets}
          label="Moisture"
          value={`${moisture}%`}
        />

        <Metric
          icon={Gauge}
          label="pH"
          value={ph}
        />

        <Metric
          icon={Wind}
          label="Respiration"
          value={respiration}
        />

        <Metric
          icon={Thermometer}
          label="Storage"
          value={`${temperature}°C`}
        />

      </div>

      {/* Optional humidity */}
      <div className="mt-3 rounded-2xl bg-white/7 p-4">

        <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
          Relative Humidity
        </p>

        <p className="mt-1 font-bold">
          {humidity}%
        </p>

      </div>

    </div>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-white/7 p-4">

      <Icon
        size={17}
        className="mb-3 text-[#A9BE87]"
      />

      <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
        {label}
      </p>

      <p className="mt-1 font-bold">
        {value}
      </p>

    </div>
  );
}