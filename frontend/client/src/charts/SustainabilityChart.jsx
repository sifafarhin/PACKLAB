import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
} from "recharts";

const data = [
  {
    metric: "Recyclability",
    score: 85,
  },
  {
    metric: "Material use",
    score: 78,
  },
  {
    metric: "Shelf life",
    score: 92,
  },
  {
    metric: "Waste reduction",
    score: 90,
  },
  {
    metric: "Energy",
    score: 68,
  },
];

export default function SustainabilityChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart
          data={data}
          cx="50%"
          cy="50%"
          outerRadius="72%"
        >
          <PolarGrid stroke="#E6E1D7" />

          <PolarAngleAxis
            dataKey="metric"
            tick={{
              fontSize: 11,
              fill: "#66706A",
            }}
          />

          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{
              fontSize: 9,
              fill: "#8A928B",
            }}
          />

          <Tooltip />

          <Radar
            name="Sustainability"
            dataKey="score"
            stroke="#8FAF62"
            fill="#8FAF62"
            fillOpacity={0.35}
          />

        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}