"use client";
import { useCart } from "../context/cartcontext";
import Link from "next/link";
import "./script.css";

export default function Cart() {
    const { cart, Increaseqty, Decreaseqty, Removeitem } = useCart();

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const totalCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <div className="cartContainer">
            <h1 className="cartHeading">Your Shopping Cart</h1>

            {cart.length === 0 ? (
                <div className="emptyCart">
                    <h2>Your cart is empty!</h2>
                    <p style={{ marginBottom: "20px", color: "#666" }}>Looks like you haven&apos;t added anything yet.</p>
                    <Link href="/" className="browseBtn">
                        Explore More Products
                    </Link>
                </div>
            ) : (
                <div>
                    <div className="cartList">
                        {cart.map((item) => (
                            <div key={item.id} className="cartCard">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="itemImg"
                                />

                                <div className="itemInfo">
                                    <h3>{item.name}</h3>
                                    <p className="itemPrice">₹{item.price}</p>
                                </div>

                                <div className="qtyControls">
                                    <button
                                        className="qtyBtn"
                                        onClick={() => Decreaseqty(item.id)}
                                        aria-label="Decrease quantity"
                                    >
                                        -
                                    </button>
                                    <span className="qtyCount">{item.quantity}</span>
                                    <button
                                        className="qtyBtn"
                                        onClick={() => Increaseqty(item.id)}
                                        aria-label="Increase quantity"
                                    >
                                        +
                                    </button>
                                </div>

                                <div className="itemTotal">
                                    <p>₹{item.price * item.quantity}</p>
                                    <button
                                        className="removeBtn"
                                        onClick={() => Removeitem(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="summaryBox">
                        <h2>Total ({totalCount} items): ₹{totalPrice}</h2>
                        <button className="checkoutBtn" onClick={() => alert("Proceeding to checkout...")}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}