import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#10b981", "#3b82f6", "#8b5cf6"];

const Stats = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const timeline = JSON.parse(localStorage.getItem("timeline") || "[]");
    const count = { Call: 0, Text: 0, Video: 0 };

    timeline.forEach((e) => {
      count[e.type] = (count[e.type] || 0) + 1;
    });

    setData([
      { name: "Call", value: count.Call },
      { name: "Text", value: count.Text },
      { name: "Video", value: count.Video },
    ]);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-10 text-gray-900">Friendship Analytics</h1>
      
      <div className="bg-white rounded-3xl shadow-xl p-10">
        <ResponsiveContainer width="100%" height={500}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={180}
              dataKey="value"
              label
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Stats;