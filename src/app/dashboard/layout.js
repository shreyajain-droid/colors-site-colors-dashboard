"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import Notification from "../notification/page";
import styles from "./script.module.css";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/customer": "Customer",
  "/product": "Product",
  "/sale": "Sale",
  "/order": "Order",
};

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "Dashboard";

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Colors</h2>
        <Link className={styles.link} href="/dashboard">Dashboard</Link>
        <Link className={styles.link} href="/customer">Customer</Link>
        <Link className={styles.link} href="/product">Product</Link>
        <Link className={styles.link} href="/sale">Sale</Link>
        <Link className={styles.link} href="/order">Order</Link>
        <h3>Report</h3>
      </div>

      <div className={styles.main}>
        <div className={styles.dashboard}>
          <h2>{title}</h2>
          <input className={styles.search} placeholder="Search" />
          <Notification />
          <div className={styles.admin}>
            <h5 className={styles.h5}>
              <img
                className={styles.img}
                src="https://i.pinimg.com/736x/d2/fa/a3/d2faa3339b31f500a1c5655ce21579a6.jpg"
                alt="Admin"
              />
              Sherlin Choudary
            </h5>
            <div className={styles.role}>
              <p className={styles.p}>Role : Admin</p>
              <p className={styles.p}>Email : sherlin@gmail.com</p>
              <p className={styles.p}>Number : 82371839</p>
              <p className={styles.p}>Last Login : Today</p>
            </div>
          </div>
        </div>

        {children}
      </div>

      <div className={styles.footer}></div>
    </div>
  );
}
