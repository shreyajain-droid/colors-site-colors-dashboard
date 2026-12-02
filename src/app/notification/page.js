"use client";

import { useState } from "react";
import styles from "./script.module.css";
import { IoNotifications } from "react-icons/io5";

export default function Notification() {
  const notifications = [
    { text: "New Order Received", day: "Today" },
    { text: "Order Shipped #2453", day: "Today" },
    { text: "Customer Review Added", day: "1d ago" },
    { text: "New Product Added", day: "2d ago" },
    { text: "Payment Update", day: "2d ago" },
    { text: "Shipping Update", day: "3d ago" },
    { text: "Order Return Update", day: "1w ago" },
    { text: "Cancellation Update", day: "1w ago" },
  ];

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.notification}>
      <button className={styles.button} onClick={() => setIsOpen(!isOpen)}>
        <IoNotifications size={40} />
        <span className={styles.badge}>{notifications.length}</span>
      </button>

      {isOpen && (
        <div className={styles.message}>
          <div className={styles.header}>
            <h4>Notification</h4>
            <span className={styles.close} onClick={() => setIsOpen(false)}>
              ✕
            </span>
          </div>

          <div className={styles.list}>
            {notifications.map((item, index) => (
              <p className={styles.p} key={index}>
                <span className={styles.text}>{item.text}</span>
                <span className={styles.day}>{item.day}</span>
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
