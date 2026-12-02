"use client"

import Hair from "../../card/page.js"
import { useCart } from "../../context/cartcontext.js";
import styles from "../../card/script.module.css"
import Link from "next/link.js";
import { IoMdArrowRoundBack } from "react-icons/io";

export default function Haircare() {
    const { cart, addToCart, Increaseqty, Decreaseqty } = useCart();

    const products = [
        {
            id: 1,
            image: "https://i.pinimg.com/736x/18/b2/7b/18b27b469489b6ada57f057781da4a05.jpg",
            offer: "extra 5% off on 799+",
            name: "Alps Goodness Sandalwood,Multani Mitti",
            price: 499,
            mrp: 799,
            discount: 40,
            delivery: "Free delivery"
        },
        {
            id: 2,
            image: "https://i.pinimg.com/736x/6d/ba/f5/6dbaf52b435685d867f82b6fae21ff1c.jpg",
            offer: "extra 5% off on 799+",
            name: "100% Natural Rosemary Oil for Hair Growth 💚)",
            price: 599,
             mrp: 799,
            discount: 20,
            delivery: "Free delivery"
        },
        {
            id: 3,
            image: "https://i.pinimg.com/736x/17/01/7c/17017c1d4b58101748627a7bc7711408.jpg",
            offer: "extra 10% off ",
            name: "L'Oreal Paris Infallible XL 3-Second Setting Spray Mist",
            price: 799,
            mrp: 899,
            discount: 10,
            delivery: "Free delivery"
        },
        {
            id: 4,
            image: "https://i.pinimg.com/736x/24/db/9e/24db9e35801dfbaf3a6af55294486631.jpg",
            offer: "extra 5% off ",
            name: "Nature's Secret for Healthy Hair,",
            price: 650,
            mrp: 800,
            discount: 40,
            delivery: "Free delivery"
        },
        {
            id: 5,
            image: "https://i.pinimg.com/1200x/06/b4/29/06b42923c1927de1331b49e1258d076a.jpg",
            offer: "extra 10% off",
            name: "Georgiemane Hair Mask | Repair Dry, Damaged Hair",
            price: 450,
            mrp: 500,
            discount: 5,
            delivery: "Free delivery"
        },
        {
            id: 6,
            image: "https://i.pinimg.com/736x/34/aa/29/34aa295b6e862187503b43f167feddca.jpg",
            offer: "extra 5% off ",
            name: "Moroccanoil Treatment Hair Oil ",
            price: 500,
            mrp: 700,
            discount: 20,
            delivery: "Free delivery"
        },
        {
            id: 7,
            image: "https://i.pinimg.com/736x/12/4d/c3/124dc3cb5cef24b3700af9bcfd0df8ea.jpg",
            offer: "extra 5% off ",
            name: "Hair Fall Rescue Dove Conditioner",
            price: 350,
            mrp: 499,
            discount: 5,
            delivery: "Free delivery"
        },
        {
            id: 8,
            image: "https://i.pinimg.com/736x/6b/fb/77/6bfb77118dcd5ba3cf7f7e8e657d41a3.jpg",
            offer: "extra 20% off ",
            name: "Streax Hair Serum",
            price: 300,
            mrp: 378,
            discount: 5,
            delivery: "Free delivery"
        },
        {
            id: 9,
            image: "https://i.pinimg.com/736x/e4/9f/cc/e49fcc0f1db0dff6f99463560bac59fc.jpg",
            offer: "extra 20% off ",
            name: "Loreal professionnel paris absolut repair shampoo",
            price: 699,
            mrp: 1000,
            discount: 40,
            delivery: "Free delivery"
        },
        {
            id: 10,
            image: "https://i.pinimg.com/736x/8c/6d/e3/8c6de37d5ba6a102c9d081c4e958f82b.jpg",
            offer: "extra 5% off ",
            name: "Curl Cream with Argan Oil ",
            price: 350,
            mrp: 500,
            discount: 15,
            delivery: "Free delivery"
        },
        {
            id: 11,
            image: "https://i.pinimg.com/1200x/8d/77/7a/8d777a5ad7d10bb45b800aacbfbf48b4.jpg",
            offer: "extra 15% off",
            name: "TRESemme Keratin Smooth Hair Mask",
            price: 499,
            mrp: 600,
            discount: 18,
            delivery: "Free delivery"
        },
        {
            id: 12,
            image: "https://i.pinimg.com/736x/10/e0/9c/10e09ca6b089b8015b94b1717c9a9c8d.jpg",
            offer: "extra 15% off ",
            name: "IKT Wax Stick",
            price: 799,
            mrp: 899,
            discount: 10,
            delivery: "Free delivery"
        },
        {
            id: 13,
            image: "https://i.pinimg.com/736x/2e/3e/c8/2e3ec81e3c40d64690b3af04fe7fa05d.jpg",
            offer: "extra 10% off",
            name: "TRESemmé Extra Hold Hair Gel",
            price: 499,
            mrp: 699,
            discount:15,
            delivery: "Free delivery"
        },
        {
            id: 14,
            image: "https://i.pinimg.com/736x/ae/2f/a8/ae2fa82103a9627546b7d67d19426863.jpg",
            offer: "extra 15% off ",
            name: "OUAI Hair Oil",
            price: 750,
            mrp: 999,
            discount: 25,
            delivery: "Free delivery"
        },
        {
            id: 15,
            image: "https://i.pinimg.com/736x/86/9a/49/869a4950955d0e0c8134aad01422c06c.jpg",
            offer: "extra 5% off ",
            name: "Kerastase Hair Serum",
            price: 650,
            mrp: 799,
            discount: 15,
            delivery: "Free delivery"
        },
        {
            id: 16,
            image: "https://i.pinimg.com/736x/64/cf/d3/64cfd39acc2c571e5590d01bcfa5f035.jpg",
            offer: "extra 15% off",
            name: "Trend Tree Methi Shampoo",
            price: 350,
            mrp: 450,
            discount: 10,
            delivery: "Free delivery"
        },
        {
            id: 17,
            image: "https://i.pinimg.com/736x/e3/3e/88/e33e88ca29900fcd5bfb43e9bb9ce704.jpg",
            offer: "extra 15% off ",
            name: "BBlunt Hair Fall Shampoo",
            price: 650,
            mrp: 750,
            discount: 10,
            delivery: "Free delivery"
        },
        {
            id: 18,
            image: "https://i.pinimg.com/736x/89/d7/7f/89d77f47d52062c9d6b35b266227b30c.jpg",
            offer: "extra 5% off",
            name: "BBlunt Hair Mask",
            price: 499,
            mrp: 799,
            discount: 40,
            delivery: "Free delivery"
        },
        {
            id: 19,
            image: "https://i.pinimg.com/736x/b2/ce/a8/b2cea87e800fdf50bdf896a3eeb34b9f.jpg",
            offer: "extra 20% off ",
            name: "Tresemme dry Shampoo",
            price: 459,
            mrp: 500,
            discount: 5,
            delivery: "Free delivery"
        },
        {
            id: 20,
            image: "https://i.pinimg.com/736x/a1/f4/d2/a1f4d2235e0395c28e9a2ce0a9fe5d64.jpg",
            offer: "extra 5% off",
            name: "Garnier Color Naturals Hair Colour",
            price: 650,
            mrp: 700,
            discount: 5,
            delivery: "Free delivery"
        },
    ];

    return (
        <div className={styles.hair}>
                <Link href="/" className={styles.homeLink}><IoMdArrowRoundBack size={50}/></Link>
            <h1>Hair Care Products</h1>
            <div className={styles.productGrid}>
                {products.map((product) => {
                    const cartItem = cart?.find((item) => item.id === product.id);
                    const quantity = cartItem ? cartItem.quantity : 0;
                    return (
                        <Hair
                            key={product.id}
                            image={product.image}
                            offer={product.offer}
                            name={product.name}
                            price={product.price}
                            mrp={product.mrp}
                            discount={product.discount}
                            delivery={product.delivery}
                            quantity={quantity}
                            handleCart={() => addToCart(product)}
                            onIncrease={() => Increaseqty(product.id)}
                            onDecrease={() => Decreaseqty(product.id)}
                        />
                    );
                })}
            </div>
            <Link href="/cart" className={styles.cartLink}>go to cart</Link>

        </div>
    )
}


