"use client"
import Hair from "@/app/card/page";
import Link from "next/link";
import styles from "../../card/script.module.css"
import { useCart } from "@/app/context/cartcontext";
import { IoMdArrowRoundBack } from "react-icons/io";

export default function Body() {
    const { addToCart, Decreaseqty, Increaseqty, cart } = useCart();
    const products = [
        {
            price: 340,
            offer: "buy 1 get 1 free",
            delivery: "free delivery",
            discount: 10,
            name: "Layer'r wottagirl vanilla twist ",
            image: "https://i.pinimg.com/736x/6c/dd/bd/6cddbd53dd72dfe3631ea0d65b292ce9.jpg",
            mrp: 400,
            id: 1

        },
        {
            price: 240,
            offer: "buy 1 get 1 free",
            delivery: "free delivery",
            discount: 50,
            name: "Vaseline Gulta Hya",
            image: "https://i.pinimg.com/736x/1f/75/04/1f7504a7a9dbbe46c560c0a6f369d7a7.jpg",
            mrp: 500,
            id: 2

        },
        {
            price: 650,
            offer: "Get 5% off more",
            delivery: "free delivery",
            discount: 20,
            name: "Nola's OG Body Oil",
             image: "https://i.pinimg.com/1200x/62/fa/1f/62fa1ffe45eaeb82a0746d735f8bb526.jpg",
            mrp: 800,
            id: 3
        },
        {
            price: 300,
            offer: "Get 5% off more",
            delivery: "free delivery",
            discount: 20,
            name: "Dove Nourishing Hand Cream",
            image: "https://i.pinimg.com/736x/72/72/05/7272058db23459bf52947ccc93abc3e8.jpg",
            mrp: 400,
            id: 4

        },
        {
            price: 500,
            offer: "buy 1 get 1 free",
            delivery: "free delivery",
            discount: 25,
            name: "Dove Brown Sugar & Coconut Body Scrub ",
            image: "https://i.pinimg.com/736x/36/2c/29/362c294e9d95d051975c70dbf2933cb8.jpg",
            mrp: 700,
            id: 5

        },
        {
            price: 600,
            offer: "Get more 10% off",
            delivery: "free delivery",
            discount: 5,
            name: " Dove Body Wash 3% Brightening Serum with Vitamin C",
            image:"https://i.pinimg.com/736x/01/ce/cb/01cecbbac90ffc92ffad4fca9eb5f5b5.jpg",
            mrp: 650,
            id: 6

        },
        {
            price: 600,
            offer: "buy 1 get 1 free",
            delivery: "free delivery",
            discount: 10,
            name: "Nivea Body Lotion",
            image: "https://i.pinimg.com/736x/c1/44/cd/c144cd303d1af31cf38070c71a86c992.jpg",
            mrp: 700,
            id: 7

        },
        {
            price: 340,
            offer: "Get more 4% off ",
            delivery: "free delivery",
            discount: 5,
            name: "Lakme blush and glow Facewash",
            image: "https://i.pinimg.com/1200x/95/48/bb/9548bbfbd782e9611c42ad5bc6e89ea9.jpg",
            mrp: 380,
            id: 8

        },
        {
            price: 800,
            offer: "Get more 20% off",
            delivery: "free delivery",
            discount: 30,
            name: "Chanel Paris Perfume",
            image: "https://i.pinimg.com/736x/50/ee/fe/50eefebddc08652820046306a5d2b5af.jpg",
            mrp: 1200,
            id: 9

        },
        {
            price: 340,
            offer: "buy 1 get 1 free",
            delivery: "free delivery",
            discount: 5,
            name: "The underarm roller for brighten skin ✨",
            image: "https://i.pinimg.com/736x/59/47/56/5947562141d322830f5ece97ffa2f311.jpg",
            mrp: 399,
            id: 10

        },
        {
            price: 340,
            offer: "Get more 5% off",
            delivery: "free delivery",
            discount: 10,
            name: "Gillette Venus Comfort glide Hair Removal Razor ",
            image: "https://i.pinimg.com/736x/83/a3/f4/83a3f4a83eeebe8f83df35e8b5256672.jpg",
            mrp: 400,
            id: 11

        },
        {
            price: 350,
            offer: "Get 10% off ",
            delivery: "free delivery",
            discount: 20,
            name: "Urban yog Hair Removal Cream Spray ",
            image: "https://i.pinimg.com/736x/b2/65/9c/b2659c4737bd224267efd61abb7422c4.jpg",
            mrp: 500,
            id: 12

        },
        {
            price: 450,
            offer: "buy 1 get 1 free",
            delivery: "free delivery",
            discount: 33,
            name: "Nivea Glow Rice Scrub",
            image: "https://i.pinimg.com/736x/c0/99/cd/c099cd5fea9234287d52cab6e7ecd807.jpg",
            mrp: 700,
            id: 13

        },
        {
            price: 500,
            offer: "buy 2 get 1 free",
            delivery: "free delivery",
            discount: 10,
            name: "Smell Like Toasted Marshmallow ALL DAY - eos 24H Lotion",
            image: "https://i.pinimg.com/736x/75/c6/9d/75c69d8f64823f78c473b88edecd6292.jpg",
            mrp: 600,
            id: 14

        },
        {
            price: 450,
            offer: "Get more 10% off ",
            delivery: "free delivery",
            discount: 10,
            name: "Body Care Routine Glowing - 3 Langkah Wajib Pakai Toner",
            image: "https://i.pinimg.com/736x/09/95/7a/09957afbdfe9e75e085a3f3c9aae23ee.jpg",
            mrp: 500,
            id: 15

        },
        {
            price: 720,
            offer: "buy 2 get 1 free",
            delivery: "free delivery",
            discount: 10,
            name: "Vaseline GlutaSmart Body Serums ",
            image: "https://i.pinimg.com/736x/c2/34/0a/c2340a5a499eae3eee26bb8e36771bd2.jpg",
            mrp: 800,
            id: 16

        },
        {
            price: 850,
            offer: "Get more 10% off ",
            delivery: "free delivery",
            discount: 5,
            name: "Plum Perfume",
            image: "https://i.pinimg.com/736x/2e/1d/63/2e1d636131bdbd390e0c0295f10c9382.jpg",
            mrp: 900,
            id: 17

        },
        
        {
            price: 850,
            offer: "get more 5% off",
            delivery: "free delivery",
            discount: 20,
            name: "Luxury Chanel No.5 Lavender Perfume",
            image: "https://i.pinimg.com/736x/7f/d3/1a/7fd31aad1cc21873f0d778cc15019f92.jpg",
            mrp: 1000,
            id: 18

        },
        
        {
            price: 500,
            offer: "buy 1 get 1 free",
            delivery: "free delivery",
            discount: 10,
            name: "Nivea Body Lotion",
            image: "https://i.pinimg.com/736x/3e/8e/15/3e8e15cdc10e158662a04e822cdac99d.jpg",
            mrp: 600,
            id: 19

        },
        
        {
            price: 600,
            offer: "buy 1 get 1 free",
            delivery: "free delivery",
            discount: 20,
            name: "Floral Body Mist ",
            image: "https://i.pinimg.com/736x/20/f5/40/20f5404616b9ac30feb7f0f52d35b21a.jpg",
            mrp: 800,
            id: 20

        },
        
    ]
    return (

        <div className={styles.hair}>
                <Link href="/" className={styles.homeLink }><IoMdArrowRoundBack size={50}/></Link>
            <h1>Body Care Products</h1>
            <div className={styles.productGrid}>
                {products.map((product) => {
                    const cartItem = cart?.find((item) => item.id === product.id);
                    const quantity = cartItem ? cartItem.quantity : 0;
                    return (
                        <Hair
                            key={product.id}
                            offer={product.offer}
                            image={product.image}
                            name={product.name}
                            discount={product.discount}
                            price={product.price}
                            mrp={product.mrp}
                            quantity={quantity}
                            handleCart={() => addToCart(product)}
                            onDecrease={() => Decreaseqty(product.id)}
                            onIncrease={() => Increaseqty(product.id)}
                            delivery={product.delivery}
                        />
                    )
                })}
            </div>
             <Link href="/cart" className={styles.cartLink}>go to cart</Link>

        </div>
    )
}