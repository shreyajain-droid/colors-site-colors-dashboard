"use client"
import styles from "./script.module.css"
import Card from "../cards/page"
import { FaShoppingCart, FaUsers } from "react-icons/fa";
import { FcSalesPerformance } from "react-icons/fc";
import SimpleBarChart from "../chart/page";
import CategoryPieChart from "../piechart/page";
import TopProduct from "../topproduct/page";
import PieChartWithNeedle from "../monthtarget/page";
import { FaFileInvoiceDollar } from "react-icons/fa";
export default function Home() {
    const card = [
        {
            id: 1,
            title: "Total Sale",
            total: "$23,999.22",
            data: {
                Day: 2382,
                Weekly: 3435,
                Monthly: 2324,
                Year: 34839
            },
            icon: <FcSalesPerformance size={35} />


        },
        {
            id: 2,
            title: "Total Orders",
            total: "1,240",
            icon: <FaShoppingCart size={30} color="#ffb703" />,
            data: {
                Day: "45 orders",
                Weekly: "310 orders",
                Monthly: "1,240 orders",
                Year: "14,800 orders"
            }
        },
        {
            id: 3,
            title: "Customer Visits",
            total: "14,890",
            icon: <FaUsers size={35} color="#48cae4" />,
            data: {
                Day: "520 visits",
                Weekly: "3,650 visits",
                Monthly: "14,890 visits",
                Year: "1,82,000 visits"
            }
        },
        {
            id: 4,
            title: "Total Expenses",
            total: "15,223",
            icon: <FaFileInvoiceDollar size={35} color="#48cae4" />,
            data: {
                Day: "2000",
                Weekly: "30000",
                Monthly: "90000",
                Year: "1,72,000 "
            }
        }
    ]
    return (
        <>
            {/* Cards Row */}
            <div className={styles.cardsContainer}>
                <div className={styles.card}>

                {card.map((item) => (
                    <Card 
                        key={item.id}
                        title={item.title}
                        total={item.total}
                        monthly={item.monthly}
                        icon={item.icon}
                        data={item.data}
                    />
                ))}
                </div>
                <CategoryPieChart className={styles.piechart}/>
            </div>

            {/* Charts Row (.bar) */}
            <div className={styles.bar}>
                <SimpleBarChart />
                <PieChartWithNeedle/>
            </div>
            <TopProduct/>
        </>
    )
}