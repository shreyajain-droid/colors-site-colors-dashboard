import Link from "next/link"

export default function Page(){
  return(
<div>
<main>
    <div className="container">
        <img className="slide" src="https://i.pinimg.com/736x/57/4e/39/574e396732765cd66db142663ed8d7bd.jpg"/>
    </div>
    <br/>
    <div className="care">
   <div className="skin">
    <img src="https://i.pinimg.com/736x/71/73/fa/7173fab1d51f4cb29f5fff0cf111cf5e.jpg" alt="" width="250"/>
    <h2>SkinCare</h2>
    <button><Link href="/products/skin">Products</Link></button>
        </div>
        <br/>
        <div className="skin">
            <img id="hair" src="https://i.pinimg.com/1200x/c6/a6/11/c6a61165e8d28a7bf8393474d271cb22.jpg" alt="" width="250"/>
            <h2>HairCare</h2>
            <button><Link href="/products/hair">Products</Link></button>
            
        </div>
        <br/>
        <div className="skin">
            <img  src="https://i.pinimg.com/736x/f2/24/07/f22407e74d0df66fc1c3392d0fede311.jpg" alt="" width="250" />
            <h2>BodyCare</h2>
            <button><Link href="/products/body">Products</Link></button>
        </div>
    </div>
    <br/>
<div className="container">
    <img className="slide" src="https://i.pinimg.com/1200x/56/4d/de/564dde860b35f737ad35b837028a1e53.jpg" alt=""/>
</div>
<br/>
<div className="main">
    <div className="serum">
        <img src="https://i.pinimg.com/736x/8a/56/4a/8a564a67c540b496b330a0d2c5ab2baf.jpg" alt="" width="300" />
        <div className="h3">
            <h2>Medicube PDRN Pink Peptide Serum</h2>

            <h3>Skin elasticity and firming It helps make sagging skin feel firmer and look plumper.Skin barrier repair and recovery: PDRN (derived from salmon DNA or sodium DNA) helps renew damaged skin and improve skin structure.
        Reducing fine lines: The 5-type peptide complex helps smooth out fine lines and wrinkles.
        Deep hydration and glow: Gives skin a healthy, hydrated, and radiant appearance.</h3>
        </div>
</div>
    <br/>
    <div className="serum">
        <img src="https://i.pinimg.com/1200x/b1/7e/de/b17edea998c4772cb933ab86a5623428.jpg" alt=""/>
        <div className="h3">

            <h2>Kérastase</h2>
            <h3>Main Use: Reduces hair fall caused by breakage and strengthens weakened roots.   Key Ingredients: Aminexil, Ginger Root, and Caffeine.   How to use: Apply directly to towel-dried or dry scalp once a day and massage in softly without rinsing.</h3>
        </div>
    </div>
    <br/>
    <div className="serum">
        <img src="https://i.pinimg.com/1200x/a7/a2/25/a7a225b19f05add4b17f96ab66b028c2.jpg" alt=""/>
        <div className="h3">

            <h2>whind Marrakech Shimmer Luminous Gel Body Oil</h2>
            <h3>Golden Shimmer & Glow: Formulated with micro-pearls to give the skin a radiant, sun-kissed illumination.   Deep Moisture: Infused with Argan Oil to nourish and hydrate dry skin.   Antioxidant Protection: Contains Vitamin E, which helps protect and smooth the skin.   Gel-Oil Formula: Absorbs easily into the skin to provide a healthy shine without feeling overly greasy.</h3>
        </div>
    </div>
    </div>
<div/>
</main>
<br/>
</div>
  )
}