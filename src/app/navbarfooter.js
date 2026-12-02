"use client"
import { usePathname } from "next/navigation";
import Link from "next/link";
import { GrInstagram } from "react-icons/gr";
import { FaTelegram } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import DashboardLayout from "./dashboard/layout";

const dashboardLinkedRoutes = ["/customer", "/product", "/sale", "/order"];

export default function NavFooter({children}){
    const pathname = usePathname();

    if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")){
        return <>{children}</>
    }

    const isDashboardLinked = dashboardLinkedRoutes.some((route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    );
    if (isDashboardLinked){
        return <DashboardLayout>{children}</DashboardLayout>
    }
    return(
        <>
         <header>
  
        <div className="nav">
            <h1>Colors</h1>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <input type="text"placeholder="search"/>
            <Link href="/cart">Cart</Link>
            <Link href="/login">Login</Link>
        </div>
    
</header>
          {children}  
<footer className="footer"> 
<div className="end">
    <h3>Help</h3>
     <h4>email:color@gmail.com</h4>
     <h4>+1-371638506</h4>
     <h4>Contact Us</h4>
     <h4>Store Locator</h4>
     <h4>Cancellation & Return</h4>
     <h4>Shipping & Delivery</h4>
     <h4>Sell on Color</h4>
</div>
<br/>
<div>
    <h3>Social media</h3>
    <h4 className="media"><GrInstagram />_colors_offical_page</h4>
    <h4 className="media"><FaTelegram  size={20}/>#Colors.channel</h4>
    <h4 className="media"><IoLogoWhatsapp size={20}/>Colors</h4>
</div>
<br/>
<div>
    <h3>Top Categories</h3>
    <h4>personal care uses</h4>
    <h4>Bath & Body</h4>
    <h4>Hair</h4>
    <h4>SKin</h4>
    <h4>Fragrance</h4>
    <h4>Health & Wellness</h4>
    <h4>Appliances</h4>
    <h4>Natural</h4>
    <h4>Luxe</h4>
    <h4>Mom & Baby</h4>
    <h4>Makeup</h4>
</div>
<br/>
<div>
    <h4>Who are we?</h4>
    <h4>Careers</h4>
    <h4>Authenticity</h4>
    <h4>Press</h4>
    <h4>Testimonials</h4>
    <h4>Color CSR</h4>
    <h4>Sustainability</h4>
    <h4>Responsible Disclosure</h4>
    <h4>Investor relations</h4>
    <h4>Link to smart QDR</h4>
</div>
<br/>
<div>
    <h3>Quick Links</h3>
    <h4>Offer Zone</h4>
    <h4>New Launches</h4>
    <h4>Color Man</h4>
    <h4>Color Fashion</h4>
    <h4>Color Pro</h4>
    <h4>Sitemap</h4>
</div>

</footer>
        </>
    )
}