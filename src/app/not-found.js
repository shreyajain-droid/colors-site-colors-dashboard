import Link from "next/link";

export default function notFound(){
    return(
        <div>
            <h1 className="text-2xl">4O4 this page is not found</h1>
            < Link href="/">back to home page</Link>
        </div>
        
    )
}