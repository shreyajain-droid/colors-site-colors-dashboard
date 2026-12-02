"use client";

import { useState } from "react";
import styles from "./script.module.css";
import { FaShoppingCart, FaDollarSign, FaBoxOpen } from "react-icons/fa";
import { IoPersonAddSharp } from "react-icons/io5";
import { LuTrendingDown } from "react-icons/lu";
function SaleCard({ item }) {
  const [selected, setSelected] = useState("day");

  return (
    <div className={styles.card}>
      <div className={styles.card1}>
        <h3>{item.Name}</h3>
        <p>{item.icon}</p>
      </div>

      <div className={styles.card2}>
        <p className={styles.count}>{item.Count}</p>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className={styles.select}
        >
          <option value="day">Day</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="year">Year</option>
        </select>
      </div>

   
      <p className={styles.p}>{item.dummyData[selected]}</p>
    </div>
  );
}

export default function Sale() {
  const dummyData = [
    {
      Name: "Item Sold",
      icon: <FaShoppingCart size={23} />,
      Count: 1200,
      dummyData: {
        day: "120 item",
        weekly: "600 item",
        monthly: "12000 item",
        year: "100000 item",
      },
    },
    {
      Name: "Profit",
      icon: <FaDollarSign size={23} />,
      Count: 50000,
      dummyData: {
        day: "12000",
        weekly: "30000",
        monthly: "128000",
        year: "2000000",
      },
    },
    {
      Name: "Loss",
      icon: <LuTrendingDown  size={23} />,
      Count: -2900,
      dummyData: {
        day: "-5000",
        weekly: "-70000",
        monthly: "-129900",
        year: "-800000",
      },
    },
    {
      Name: "Customer Added",
      icon: <IoPersonAddSharp size={23} />,
      Count: 2000,
      dummyData: {
        day: "2000 Added",
        weekly: "10000 Added",
        monthly: "120000 Added",
        year: "1800000 Added",
      },
    },
    {
      Name: "Item Added",
      icon: <FaBoxOpen size={23} />,
      Count: 2000,
      dummyData: {
        day: "200 Added",
        weekly: "1000 Added",
        monthly: "12000 Added",
        year: "1800000 Added",
      },
    },

  
  ];

  return (
    <div className={styles.container}>
      <h1>Sales Report</h1>
      <div className={styles.cardWrapper}>
        {dummyData.map((item, index) => (
          <SaleCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
}