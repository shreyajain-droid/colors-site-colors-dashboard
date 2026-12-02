"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import "./script.css"
import { signIn } from "next-auth/react"
import { IoMdArrowRoundBack } from "react-icons/io";
import { FcGoogle } from "react-icons/fc";

export default function Login(){
    const router = useRouter();
    const[view,setView]=useState("default");
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[number,setNumber]=useState("");
    const[password,setPassword]=useState("");
    const submitHandler=(e)=>{
        e.preventDefault();
        localStorage.setItem("name",name);
        localStorage.setItem("number",number);
        localStorage.setItem("password",password);
        document.cookie = "isLoggedIn=true; path=/";
        setName("");
        setNumber("");
        setPassword("");
        router.push("/");
    }
 const handleEmailSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Email:", email, "Password:", password);
    alert(`Email submitted: ${email}`);
    };
    
const googleHandler=()=>{
    signIn("google",{callbackUrl:"/"
        });
    };
        
    return(
        <div className="container-box">
    <div>
    {view==="default"&&(
        <div className="sign">
        <h1> Login or Signup</h1>
        <p>Get started & grab best offers!</p>
        <div className="up">
            <input type="tel" placeholder="Mobile Number" value={number} onChange={(e)=>setNumber(e.target.value)}/>
            <button className="otp"> Send OTP</button>
        </div>
   <div className="divider"><span>or sign in using</span></div>
   <button type="button" className="option-btn" onClick={()=>setView("email")}>
    Sign in with Mobile / Email 
   </button>
   <button type="button" className="google" onClick={googleHandler}>
<FcGoogle size={50} /><span>Continue with Google</span>
   </button>
        </div>
    )
        }
        {
            view==="email" &&(
                <div className="view-content">
                    <div className="btn">
                 <button className="back" type="button" onClick={()=>setView("default")}><IoMdArrowRoundBack size={50}/></button>
                    </div>
                   <h1 className="mail"> Email Login</h1>
                    <p>sign in or create a new account</p>
                           <form className="form" onSubmit={submitHandler}>
  <label htmlFor="name">UserName: </label>
  <input type="text" placeholder="Enter your name" id="name" value={name} onChange={(e)=>setName(e.target.value)} required/>
  <label htmlFor="password">Password: </label>
  <input type="password" placeholder="Enter your password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>
  
  <button type="submit" className="button">Proceed</button>
</form>
    
         
                 </div>
        
    )
        }
    </div>
</div>
    )
}