import styles from "./script.module.css"
export default function Product() {
const products=[
    {
        id:1,
        Name:"BodyWash",
        Cost:459,
        Offer:"45%",
   Rating:4.3     
    },
    {
        id:2,
        Name:"Lipstick",
        Cost:499,
        Offer:"25%",
   Rating:4.1     
    },
    {
        id:3,
        Name:"Foundation",
        Cost:899,
        Offer:"15%",
   Rating:4.4     
    },
    {
        id:4,
        Name:"BodyMist",
        Cost:400,
        Offer:"25%",
   Rating:4     
    },
    {
        id:5,
        Name:"Lip Oil",
        Cost:359,
        Offer:"5%",
   Rating:4.5    
    },
    {
        id:6,
        Name:"Shampoo",
        Cost:799,
        Offer:"45%",
   Rating:4.3     
    },
    {
        id:7,
        Name:"Conditioner",
        Cost:459,
        Offer:"45%",
   Rating:4    
    },
    {
        id:8,
        Name:"Hair Oil",
        Cost:659,
        Offer:"35%",
   Rating:4.3     
    },
    {
        id:9,
        Name:"Hair Spray",
        Cost:800,
        Offer:"10%",
   Rating:3.9    
    },
    {
        id:10,
        Name:"Lipstick",
        Cost:387,
        Offer:"5%",
   Rating:4.1    
    },
    {
        id:11,
        Name:"Face Wash",
        Cost:289,
        Offer:"15%",
   Rating:3.8  
    },
    {
        id:12,
        Name:"Night Cream",
        Cost:599,
        Offer:"12%",
   Rating:4    
    },
    {
        id:13,
        Name:"Sheet Mask",
        Cost:100,
        Offer:"3%",
   Rating:4    
    },
    {
        id:14,
        Name:"Scrub",
        Cost:688,
        Offer:"5%",
   Rating:4.8     
    },
    {
        id:15,
        Name:"Toner",
        Cost:450,
        Offer:"10%",
   Rating:3.3     
    },
    {
        id:16,
        Name:"Serum",
        Cost:759,
        Offer:"67%",
   Rating:4     
    },
    {
        id:17,
        Name:"Face Oil",
        Cost:599,
        Offer:"15%",
   Rating:4.2
    },
    {
        id:18,
        Name:"Body Oil",
        Cost:459,
        Offer:"25%",
   Rating:3.6  
    },
    {
        id:19,
        Name:"Body lotion",
        Cost:399,
        Offer:"28%",
   Rating:3.9 
    },
    {
        id:20,
        Name:"Body Scrub",
        Cost:350,
        Offer:"15%",
   Rating:4   
    }
]
    return (
        <div className={styles.container}>
            <h1>Product</h1>
            <table className={styles.table}>
                <thead className={styles.head}>
                    <tr>
                        <th>SNo.</th>
                        <th>Product</th>
                        <th>cost</th>
                        <th>Offer</th>
                        <th>Rating</th>
                    </tr>
                </thead>
                <tbody className={styles.body}>
                        {
                            products.map((item,index)=>(
    <tr key={index}>
    <td>{item.id}</td>
    <td>{item.Name}</td>
    <td>{item.Cost}</td>
    <td>{item.Offer}</td>
    <td>{item.Rating}</td>
                    </tr>
))
}
                </tbody>
            </table>
        </div>
    )
}