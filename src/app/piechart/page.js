"use client";
import styles from"./script.module.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "SkinCare", value: 700 },
  { name: "HairCare", value: 320 },
  { name: "BodyCare", value: 280 },
 
];

const COLORS = ["#114047", "#1082c7", "#ffb703"];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (cx == null || cy == null || innerRadius == null || outerRadius == null) {
    return null;
  }
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      fontSize="17"
      fontWeight="bold"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function CategoryPieChart() {
  return (
    <div className={styles.piechart}>
      <h3 > Top Category </h3>
      <ResponsiveContainer width="100%" height="100%" >
        <PieChart className={styles.pie}>
          <Pie 
            data={data}
            cx="50%"
            cy="45%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={100}
           
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}
             />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" height={56} />
        </PieChart>
      </ResponsiveContainer>
    
    </div>
  );
}
