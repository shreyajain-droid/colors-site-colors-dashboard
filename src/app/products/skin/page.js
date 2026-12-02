"use client"
import Hair from "@/app/card/page"
import { useCart } from "../../context/cartcontext.js";
import styles from "../../card/script.module.css"
import Link from "next/link.js";
import { IoMdArrowRoundBack } from "react-icons/io";

export default function Haircare() {
    const { cart, addToCart, Increaseqty, Decreaseqty } = useCart();

    const products = [
        {
            id: 0,
            price: 300,
            name: "Dermodac",
            offer: "extra 5% off on 230+",
            image: "https://i.pinimg.com/736x/16/21/a3/1621a32fdaf40da51709c080803007d2.jpg",
            mrp: 500,
            discount: 10,
            delivery: "free delivery",
        },
        {
            id: 1,
            price: 300,
            name: "Bella Vita Organic NicoLips Lip Scrub",
            offer: "extra 5% off",
            image: "https://i.pinimg.com/736x/0f/5b/54/0f5b548427fb1c51325ca344e25403f2.jpg",
            mrp: 500,
            discount: 20,
            delivery: "free delivery",
        },
        {
            id: 2,
            price: 250,
            name: "Vaseline Lip Therapy",
            offer: "extra 10% off ",
            image: "https://i.pinimg.com/736x/d7/b9/97/d7b997fa5ce70f902776d80a67556377.jpg",
            mrp: 300,
            discount: 5,
            delivery: "free delivery",
        },
        {
            id: 3,
            price: 230,
            name: "Dot & Key CICA Face Wash",
            offer: "extra 5% off ",
            image: "https://i.pinimg.com/736x/fa/e7/0e/fae70e3f19c47aa8ea9240cd4fde1361.jpg",
            mrp: 500,
            discount: 10,
            delivery: "free delivery",
        },
        {
            id: 4,
            price: 100,
            name: "Garnier Vitamin C Sheet Mask",
            offer: "extra 10% off ",
            image: "https://i.pinimg.com/1200x/3c/39/7d/3c397d85b39ec4b8a6c2d55d66d18839.jpg",
            mrp: 150,
            discount: 5,
            delivery: "free delivery",
        },
        {
            id: 5,
            price: 350,
            name: "Night Face Moisturizer with Ceramides & Niacinamide",
            offer: "extra 10% off ",
            image: "https://i.pinimg.com/736x/1b/bc/63/1bbc633c4549cd551129dbde3d232b33.jpg",
            mrp: 500,
            discount: 20,
            delivery: "free delivery",
        },
        {
            id: 6,
            price: 350,
            name: " Cera Ve Hydrating Toner For Oily Skin",
            offer: "extra 5% off",
            image: "https://i.pinimg.com/736x/e6/dc/c3/e6dcc334a90a4f3f6a6a5eb160754a2a.jpg",
            mrp: 500,
            discount: 15,
            delivery: "free delivery",
        },
        {
            id: 7,
            price: 130,
            name: "medicube Jelly Eye Mask PDRN Pink Collagen",
            offer: "extra 5% off",
            image: "https://i.pinimg.com/736x/73/70/c5/7370c5a0b2f1b8f919f12f915548a565.jpg",
            mrp: 200,
            discount: 5,
            delivery: "free delivery",
        },
        {
            id: 8,
            price: 200,
            name: "Rose Glow",
            offer: "extra 5% off",
            image: "https://i.pinimg.com/736x/57/9f/9c/579f9c6b607d5edc0e7fcc198a8548cd.jpg",
            mrp: 300,
            discount: 10,
            delivery: "free delivery",
        },
        {
            id: 9,
            price: 130,
            name: "ponds light sunscreen best for every skin type with SPF 55 PA++",
            offer: "extra 15% off ",
            image: "https://i.pinimg.com/736x/17/6f/81/176f817134ec538c01a20286815d2415.jpg",
            mrp: 300,
            discount: 10,
            delivery: "free delivery",
        },
        {
            id: 10,
            price: 350,
            name: "Cera Ve Eye repair Cream",
            offer: "extra 5% off",
            image: "https://i.pinimg.com/736x/d5/6f/20/d56f20886f5c0ea1351f7b073b161a1b.jpg",
            mrp: 500,
            discount: 15,
            delivery: "free delivery",
        },
        {
            id: 11,
            price: 450,
            name: "Chemist At Play Gentle Exfoliating Face Scrub",
            offer: "extra 15% off ",
            image: "https://i.pinimg.com/1200x/c7/e3/39/c7e3399de98173d08869b0d31fa2c929.jpg",
            mrp: 500,
            discount: 4,
            delivery: "free delivery",
        },
        {
            id: 12,
            price: 300,
            name: "MARS Three Words Velvet Lip Tint",
            offer: "extra 10% off",
            image: "https://i.pinimg.com/736x/f5/7f/48/f57f4892219ea0a1c68cbaa332956757.jpg",
            mrp: 399,
            discount: 5,
            delivery: "free delivery",
        },
        {
            id: 13,
            price: 400,
            name: "Garnier Micellar Water",
            offer: "extra 15% off",
            image: "https://i.pinimg.com/736x/ad/45/a4/ad45a453c0ab7c9ab9c2346c648127d7.jpg",
            mrp: 500,
            discount: 10,
            delivery: "free delivery",
        },
        {
            id: 14,
            price: 70,
            name: "DR.RASHEL Vitamin C Nose Strip ",
            offer: "extra 5% off",
            image: "https://i.pinimg.com/736x/80/72/23/807223e319d0ff06f3ec57725429c298.jpg",
            mrp: 100,
            discount: 2,
            delivery: "free delivery",
        },
        {
            id: 15,
            price: 350,
            name: "Plum Rice Water Gel Cream",
            offer: "extra 20% off",
            image: "https://i.pinimg.com/736x/24/4e/b6/244eb6f56e5913902054e94632d1f318.jpg",
            mrp: 500,
            discount: 15,
            delivery: "free delivery",
        },
        {
            id: 16,
            price: 450,
            name: "Plum face water and Niacinamide toner",
            offer: "extra 5% off ",
            image: "https://i.pinimg.com/736x/61/b6/f1/61b6f1432305e2449aa8f73d8d112fc8.jpg",
            mrp: 500,
            discount: 5,
            delivery: "free delivery",
        },
        {
            id: 17,
            price: 300,
            name: "Cetaphil Gentle Hydrating Skin Cleanser",
            offer: "extra 5% off",
            image: "https://i.pinimg.com/736x/94/85/67/948567c62ceabeba8e40b57951d224b2.jpg",
            mrp: 400,
            discount: 10,
            delivery: "free delivery",
        },
        {
            id: 18,
            price: 230,
            name: "Simple Refreshing Facewash",
            offer: "extra 5% off",
            image: "https://i.pinimg.com/736x/2e/4d/70/2e4d70861f374d2fa8c6e2a01fe8818c.jpg",
            mrp: 500,
            discount: 10,
            delivery: "free delivery",
        },
        {
            id: 19,
            price: 450,
            name: "Dior Lip Glow Oil ",
            offer: "extra 5% off",
            mrp: 500,
            discount: 3,
            image: "https://i.pinimg.com/736x/52/e8/2a/52e82aa61d1d34b788c234aebc9d93ba.jpg",
            delivery: "free delivery",
        },


    ]
    return (
        
        <div className={styles.hair}>
            <Link href="/" className={styles.homeLink}><IoMdArrowRoundBack size={50}/></Link>
            <h1>Skin Care Products</h1>
            <div className={styles.productGrid}>
                {products.map((product) => {
                    const cartItem = cart?.find((item) => item.id === product.id);
                    const quantity = cartItem ? cartItem.quantity : 0;
                    return (
                        <Hair
                            key={product.id}
                            image={product.image}
                            offer={product.offer}
                            price={product.price}
                            name={product.name}
                            quantity={quantity}
                            mrp={product.mrp}
                            discount={product.discount}
                            delivery={product.delivery}
                            handleCart={() => addToCart(product)}
                            onDecrease={() => Decreaseqty(product.id)}
                            onIncrease={() => Increaseqty(product.id)}
                        />
                    )
                })}
            </div>
            <Link href="/cart" className={styles.cartLink}>go to cart</Link>

        </div>

    )
}