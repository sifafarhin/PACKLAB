import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  {
    material: "LDPE",
    OTR: 12,
    WVTR: 9,
  },
  {
    material: "HDPE",
    OTR: 8,
    WVTR: 6,
  },
  {
    material: "PET/PE",
    OTR: 5,
    WVTR: 4,
  },
  {
    material: "MET-PET",
    OTR: 2,
    WVTR: 2,
  },
];

export default function BarrierChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: -15,
            bottom: 5,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#E6E1D7"
          />

          <XAxis
            dataKey="material"
            tick={{
              fontSize: 11,
              fill: "#66706A",
            }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tick={{
              fontSize: 11,
              fill: "#66706A",
            }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip />

          <Bar
            dataKey="OTR"
            name="OTR"
            fill="#6FA7A0"
            radius={[6, 6, 0, 0]}
          />

          <Bar
            dataKey="WVTR"
            name="WVTR"
            fill="#E7A46B"
            radius={[6, 6, 0, 0]}
          />

        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}