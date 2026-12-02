"use client";

import { useState } from "react";
import styles from "./script.module.css";

export default function Order() {
  const initialOrder = [
    {
      No: 1,
      Name: "ALias",
      OrderID: 2453,
      Qty: 2,
      Product: "Body Wash",
      Cost: 392,
      Status: "Delivered",
      image:"https://i.pinimg.com/1200x/ab/22/fe/ab22fe9ef252d62ccc1bb87e1d25bfd0.jpg"
    },
    {
      No: 2,
      Name: "Priyanka",
      OrderID: 4727,
      Qty: 1,
      Product: "Lipstick",
      Cost: 500,
      Status: "Pending",
      image:"https://i.pinimg.com/736x/f9/40/2a/f9402a726373eaef95b7428b4fde7def.jpg"

    },
    {
      No: 3,
      Name: "Tannu",
      OrderID: 5867,
      Qty: 3,
      Product: "Lip Tint",
      Cost: 900,
      Status: "Return",
image:"https://i.pinimg.com/736x/5e/e4/ab/5ee4abf36be61879f896b96c3575f831.jpg"
    },
    {
      No: 4,
      Name: "Tarun",
      OrderID: 6783,
      Qty: 1,
      Product: "Hair Wax",
      Cost: 500,
      Status: "Delivered",
      image:"https://i.pinimg.com/1200x/20/f5/b5/20f5b5f49542d128b6659569ff78a8d2.jpg"

    },
    {
      No: 5,
      Name: "Shivangi",
      OrderID: 8929,
      Qty: 2,
      Product: "Body Oil",
      Cost: 1000,
      Status: "Cancelled",
      iamge:"https://i.pinimg.com/1200x/4d/0a/5f/4d0a5f2015b84f6282bdf2debd96f5e7.jpg"

    },
    {
      No: 6,
      Name: "Dev",
      OrderID: 2473,
      Qty: 5,
      Product: "Deo",
      Cost: 1200,
      Status: "Pending",
      image:"https://i.pinimg.com/736x/99/f4/b0/99f4b0f7ea481e23bef5b6aff494b963.jpg"

    },
    {
      No: 7,
      Name: "Atharav",
      OrderID: 3443,
      Qty: 4,
      Product: "Sheet Mask",
      Cost: 250,
      Status: "Return",
      image:"https://i.pinimg.com/736x/39/e5/39/39e539bcba978fb6d95903dc74a120ab.jpg"

    },
    {
      No: 8,
      Name: "Tisha",
      OrderID: 8443,
      Qty: 2,
      Product: "Serum",
      Cost: 600,
      Status: "Delivered",
      image:"https://i.pinimg.com/736x/3d/78/1f/3d781f79997ceb1b0c9a438ff6a84ca4.jpg"

    },
    {
      No: 9,
      Name: "Emmy",
      OrderID: 1482,
      Qty: 5,
      Product: "Lipstick",
      Cost: 1300,
      Status: "Pending",
      image:"https://i.pinimg.com/1200x/0b/64/c5/0b64c5821416bd61f58a1354d6c15d5b.jpg"

    },
    {
      No: 10,
      Name: "Jass Singh",
      OrderID: 7281,
      Qty: 2,
      Product: "Sheet Mask",
      Cost: 150,
      Status: "Cancelled",
      image:"https://i.pinimg.com/1200x/1b/09/05/1b0905af0b719fdc60d98e096754b445.jpg"

    },
    {
      No: 11,
      Name: "Manish Kumar",
      OrderID: 6171,
      Qty: 6,
      Product: "Body Mist",
      Cost: 3000,
      Status: "Pending",
      image:"https://i.pinimg.com/736x/d3/f3/0b/d3f30b6c24550d693c20dc7e4e9a24ee.jpg"

    },
    {
      No: 12,
      Name: "Garima",
      OrderID: 2253,
      Qty: 2,
      Product: "Night Cream",
      Cost: 700,
      Status: "Return",
      image:"https://i.pinimg.com/736x/56/fa/7d/56fa7d984c3a67531ec4bc01e396d088.jpg"

    },
    {
      No: 13,
      Name: "Lavanya",
      OrderID: 3728,
      Qty: 3,
      Product: "Lip Mask",
      Cost: 400,
      Status: "Delivered",
      image:"https://i.pinimg.com/736x/99/79/85/997985adab2c152079a45ac507fc2a73.jpg"

    },
    {
      No: 14,
      Name: "Tanish",
      OrderID:4728,
      Qty: 2,
      Product: "Serum",
      Cost: 600,
      Status: "Cancelled",
      image:"https://i.pinimg.com/736x/32/c0/34/32c034d525ef9e18fc860c54bef2f23a.jpg"
    },
    {
      No: 15,
      Name: "Divya",
      OrderID: 7282,
      Qty: 2,
      Product: "Sheet Mask",
      Cost: 300,
      Status:"Pending",
      image:"https://i.pinimg.com/1200x/c4/59/64/c459644df2b93ae2dd656eb055910979.jpg"

    },
    {
      No: 16,
      Name: "Shiva",
      OrderID: 9172,
      Qty: 1,
      Product: "Body Wash",
      Cost: 250,
      Status: "Delivered",
      image:"https://i.pinimg.com/736x/ca/df/2e/cadf2ed2e00f43a6722da2e41a64ad39.jpg"

    },
    {
      No: 17,
      Name: "Shruti",
      OrderID: 2403,
      Qty: 2,
      Product: "Lipstick",
      Cost: 650,
      Status: "Cancelled",
      image:"https://i.pinimg.com/736x/6e/f1/39/6ef1398c050bcf40c406a48e22952448.jpg"

    },
    {
      No: 18,
      Name: "Ahaan",
      OrderID: 2293,
      Qty: 1,
      Product: "Body Mist",
      Cost: 450,
      Status: "Delivered",
      image:"https://i.pinimg.com/736x/14/bc/12/14bc129ba15ba9f3b61f38a48f480b56.jpg"

    },
    {
      No: 19,
      Name: "Komal",
      OrderID: 1443,
      Qty: 4,
      Product: "Lip Balm",
      Cost: 750,
      Status: "Cancelled",
      image: "https://i.pinimg.com/736x/c9/3f/46/c93f46a010382f049d96e45eb752a263.jpg"
    },
    {
      No: 20,
      Name: "Himanshu",
      OrderID: 7443,
      Qty: 1,
      Product: "Hair Oil",
      Cost: 782,
      Status: "Return",
      image: "https://i.pinimg.com/1200x/6c/7a/ea/6c7aead81dba4d61cab33af32e1de533.jpg"
    },
  ];

  const [orderList, setOrderList] = useState(initialOrder);
const[filterqty,setFilterQty]=useState("All");
const[filterproduct,setFilterProduct]=useState("All");
const [filterstatus,setFilterStatus]=useState("All");
const Filterorder=orderList.filter((item)=>{
  const matchQty=filterqty==="All"|| item.Qty===Number(filterqty);
const matchProduct=filterproduct==="All"|| item.Product === filterproduct;
  const matchStatus=filterstatus==="All"||item.Status === filterstatus;
  return(matchQty && matchProduct&& matchStatus)
})
 

  const handleUpdate = (index, field, value) => {
    setOrderList((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead className={styles.head}>
          <tr>
            <th className={styles.th}>No</th>
            <th className={styles.th}>Name</th>
            <th className={styles.th}>Order ID</th>
            <th className={styles.th}>
              <div className={styles.thContent}>
                <span>Qty</span>
              <select value={filterqty}
              onChange={(e)=>setFilterQty(e.target.value)}
               className={styles.filterSelect}>
                <option value="All">All</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>

              </select>
              </div>
            </th>

            <th className={styles.th}>
              <div className={styles.thContent}>
                <span>Product</span>
                <select
                  value={filterproduct}
                  onChange={(e) => setFilterProduct(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="All">All</option>
                  <option value="Body Wash">Body Wash</option>
                  <option value="Serum">Serum</option>
                  <option value="Shampoo">Shampoo</option>
                  <option value="Facewash">Facewash</option>
                  <option value="Bodyoil">Bodyoil</option>
                  <option value="Setting Spray">Setting Spray</option>
                  <option value="BodyLotion">BodyLotion</option>
                </select>
              </div>
            </th>

            <th className={styles.th}>Cost</th>

           
            <th className={styles.th}>
              <div className={styles.thContent}>
                <span>Status</span>
                <select
                  value={filterstatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="All">All</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Return">Return</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </th>
          </tr>
        </thead>
        <tbody className={styles.body}>
          {Filterorder.length === 0 ? (
            <tr>
              <td colSpan="7" className={styles.emptyMsg}>
                No matching orders found
              </td>
            </tr>
          ) : (
            Filterorder.map((item, index) => (
              <tr key={index}>
                <td className={styles.td}>{item.No}</td>
                <td className={styles.td}>
                  <div className={styles.userCell}>
                    <img
                      className={styles.img}
                      src={item.image || "https://i.pinimg.com/736x/4c/25/b6/4c25b69a35b8e4271ab98f42a17dbbf4.jpg"}
                      alt={item.Name}
                    />
                    <span className={styles.name}>{item.Name}</span>
                  </div>
                </td>
                <td className={styles.td}>#{item.OrderID}</td>
                <td className={styles.td}>{item.Qty}</td>
                <td className={styles.td}>{item.Product}</td>
                <td className={styles.td}>₹{item.Cost}</td>
                <td className={styles.td}>{item.Status}</td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
}