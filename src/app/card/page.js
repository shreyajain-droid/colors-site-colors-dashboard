"use client"
import styles from "./script.module.css"

export default function Hair({
    image = "https://i.pinimg.com/736x/18/b2/7b/18b27b469489b6ada57f057781da4a05.jpg",
    offer = "extra 5% off on 799+",
    name = "Alps Goodness Sandalwood,Multani Mitti,Neem & Turmeric Powder (50 gm)",
    price = 499,
    mrp = 799,
    discount = 40,
    delivery = "Free delivery",
    handleCart,
    quantity = 0,
    onIncrease,
    onDecrease
}){
    return(
        <div className={styles.container}>
            <img src={image} alt={name}/>
            <div className={styles.offer}>{offer}</div>
            <h3>{name}</h3>
            <h2>₹{price} <del>₹{mrp}</del> {discount}% off</h2>
            <h3>{delivery}</h3>
            {quantity === 0 ? (
                <button className={styles.addBtn} onClick={handleCart}>
                    Add to cart
                </button>
            ) : (
                <div className={styles.qtyControl}>
                    <button onClick={onDecrease}>-</button>
                    <span>{quantity}</span>
                    <button onClick={onIncrease}>+</button>
                </div>
            )}
        </div>
    )
}
