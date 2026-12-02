"use client"
import { useState } from "react";
import { FcSalesPerformance } from "react-icons/fc";
import styles from "./script.module.css"

export default function Card({ title = "Total Sale", total = "$23,999.22", data ,icon}){
    const dummysale = data || {
        Day:"$2328.232",
        Weekly:"$36439.343",
        Monthly:"$59359.234",
        Year:"$898953.0200"
    };

    const[selected,setSelected]=useState("Day");
    return(
        <div className={styles.card}>
            <div className={styles.top}>
                <h1>{title}</h1>
           {icon}
            </div>

            <h3 className={styles.h3}>{total}</h3>
            <div className={styles.opt}>
                <select value={selected} onChange={(e)=>setSelected(e.target.value)} className={styles.select}>
                    <option value="Day">Day</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Year">Year</option>
                </select>
                <h3 className={styles.opth3}>{dummysale[selected]}</h3>
            </div>
        </div>
    )
}