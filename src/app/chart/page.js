"use client"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styles from "./script.module.css"

const data = [
  { month: "Jan", Sales: 2333, Orders: 50 },
  { month: "Feb", Sales: 3400, Orders: 100 },
  { month: "March", Sales: 4555, Orders: 42 },
  { month: "April", Sales: 2333, Orders: 42 },
  { month: "May", Sales: 2333, Orders: 42 },
  { month: "June", Sales: 2333, Orders: 42 },
  { month: "July", Sales: 2333, Orders: 42 },
  { month: "Aug", Sales: 2333, Orders: 42 },
  { month: "Sept", Sales: 2333, Orders: 42 },
  { month: "Oct", Sales: 2333, Orders: 42 },
  { month: "Nov", Sales: 2333, Orders: 42 },
  { month: "Dec", Sales: 2333, Orders: 42 },
]
export default function SimpleBarChart() {
  return (
   

      <div className={styles.chart}>
        <h1> Sales & Orders Overview</h1>
        <ResponsiveContainer style={{ width: "100%", height: "100%" }}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 15, fill: "#333" }} />
            <YAxis tick={{ fontSize: 15, fill: "#3b3737ff" }} />
            <Tooltip />
            <Legend wrapperStyle={{top:"460px"}}/>
            <Bar dataKey="Sales" fill="#114047" tick={{ fontSize: 24, fill: "#114047" }} radius={[6, 6, 0, 0]} name="Sales" />
            <Bar dataKey="Orders" fill="#9fd3c7" tick={{ fontSize: 24, fill: "#9fd3c7" }} radius={[6, 6, 0, 0]} name="Orders" />
          </BarChart>
        </ResponsiveContainer>
      </div>
  )
}


