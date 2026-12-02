import styles from "./script.module.css"
export default function TopProduct() {
    const product=[
        {
            id:1,
            Name:"Body Wash",
            image:"https://i.pinimg.com/736x/72/3f/dd/723fdd39df1e1fc28306bf4c36bc064b.jpg",
            cost :345,
            rating:4.5
        },
        {
            id:2,
            Name:"Body Lotion",
            image:"https://i.pinimg.com/1200x/a2/40/a6/a240a6178992b56c2b8e1ab4c5055f06.jpg",
            cost :400,
            rating:4
        },
        {
            id:3,
            Name:"Hair Oil",
            image:"https://i.pinimg.com/736x/fb/0e/9a/fb0e9a5054c953c06ae686c800e2e819.jpg",
            cost :500,
            rating:4.1
        },
        {
            id:4,
            Name:"Shampoo",
            image:"https://i.pinimg.com/736x/46/b8/11/46b811a6014612e134a4991a733823ff.jpg",
            cost :600,
            rating:4.2
        },
        {
            id:5,
            Name:"Lip Balm",
            image:"https://i.pinimg.com/736x/89/31/c3/8931c375510975a3e36e3b2a9f605b2e.jpg",
            cost :300,
            rating:3.9
        },
        {
            id:6,
            Name:"Face Wash",
            image:"https://i.pinimg.com/736x/fa/e7/0e/fae70e3f19c47aa8ea9240cd4fde1361.jpg",
            cost :299,
            rating:4.3
        },
        {
            id:7,
            Name:"Lipstick",
            image:"https://i.pinimg.com/736x/68/fc/01/68fc011259b211b88692d634adf1551f.jpg",
            cost :788,
            rating:4.8
        },
        {
            id:8,
            Name:"Sheet Mask",
            image:"https://i.pinimg.com/1200x/3c/39/7d/3c397d85b39ec4b8a6c2d55d66d18839.jpg",
            cost :300,
            rating:4
        },
        {
            id:9,
            Name:"Serum",
            image:"https://i.pinimg.com/736x/68/00/5b/68005bf84c9b6e852ef69d1031bcd547.jpg",
            cost :655,
            rating:4.4
        },
        {
            id:10,
            Name:"Conditioner",
            image:"https://i.pinimg.com/736x/12/4d/c3/124dc3cb5cef24b3700af9bcfd0df8ea.jpg",
            cost :600,
            rating:4
        },
       
    ]
    return (
        <div className={styles.container}>
            <h1 className={styles.h1}>Top Products</h1>
            <table className={styles.table}>
                <thead className={styles.head}>
                    <tr>
                        <th>SNo.</th>
                        <th>Name</th>
                        <th>Image</th>
                        <th>Cost</th>
                        <th>Rating</th>
                    </tr>
                </thead>
                <tbody className={styles.body}>
                    {
product.map((item,index)=>(

                    <tr key={index}>
                        <td>{item.id}</td>
                        <td>{item.Name}</td>
                        <td><img className={styles.img} src={item.image}/></td>
                        <td>{item.cost}</td>
                        <td>{item.rating}</td>
                    </tr>
))
                    }
                </tbody>
            </table>
        </div>
    )
}   