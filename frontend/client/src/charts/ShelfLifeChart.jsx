import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ShelfLifeChart() {
  const data = [
    { day: "Day 1", quality: 100 },
    { day: "Day 4", quality: 94 },
    { day: "Day 7", quality: 87 },
    { day: "Day 10", quality: 78 },
    { day: "Day 14", quality: 65 },
    { day: "Day 18", quality: 48 },
  ];

  return (
    <div className="w-full h-[320px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 20,
            left: 0,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="day" />

          <YAxis
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
          />

          <Tooltip
            formatter={(value) => [`${value}%`, "Quality"]}
          />

          <Line
            type="monotone"
            dataKey="quality"
            stroke="#8FAF62"
            strokeWidth={3}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ShelfLifeChart;