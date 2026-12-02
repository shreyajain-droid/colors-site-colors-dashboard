"use client"
import Link from "next/link";
import styles from "./script.module.css"
import { RiCustomerService2Fill } from "react-icons/ri";
import { FcAssistant } from "react-icons/fc";
import { RiSecurePaymentLine } from "react-icons/ri";
export default function About(){

    return(
        <div className={styles.about}>
<div className={styles.page}>
            <img  className={styles.image} src="https://i.pinimg.com/736x/d8/cd/f0/d8cdf08aef5644ea6c17457d338fa5bc.jpg" alt=""/>
            <h3  className={styles.heading}> a space where every woman feels free to enjoy beauty without any inhibitions.</h3>
            <p className={styles.point}> we understand the power of beauty and the joy it can bring to a person like the bliss in the soothing rituals of skincare or the excitement of finding the perfect foundation.

            </p>
            <p className={styles.point}> but beauty van sometimes feel intimidating and out of reach finding quality products that truely meet your needs without compromise can be hard!</p>
            <img className={styles.images} src="https://i.pinimg.com/736x/b9/27/da/b927dac9223a34d9699700c143e5a626.jpg"/>
            <img className={styles.images} src="https://i.pinimg.com/736x/27/98/30/2798309d02f06c2318032f83ee6dab60.jpg"/>
            <img className={styles.images} src="https://i.pinimg.com/736x/e8/59/0d/e8590d483ec306d2a8aa979387b42cd1.jpg"/>
            <img className={styles.images} src="https://i.pinimg.com/736x/8f/41/1d/8f411db13ddca481793f05f3127f266f.jpg"/>
            <p>which is why we make great quality beauty products that remain affordable and accessible to all indian women</p>
            <h3>we are on a mission to</h3>
        <h2> make every indian women feel beautiful</h2>
</div>
        <div className={styles.sec1}>
<h3 className={styles.h3}> we are rooted in</h3>
<h3 className={styles.purple}> our values</h3>
<p> our story began as a small startup with big dreams driven by humility and a hunger for excellence</p>
        </div>
<div className={styles.sec2}>
    <div className={styles.para1}>
<h2>be humble</h2>
<p>humility allows us to grow ,stay curious, and be open to new ideas and deefback it helps us apporach each day with an open mind, recognizing there&apos;s always room to learn and grow.</p>
    </div>
    <div className={styles.para2}  >
        <p>our hungry  and ambition for growth drive us forward, turning challenges into opportunities to learn, expand our skills, and constantly improve to create better experiences for our customers.</p>
        <h2>be hungry</h2>
    </div>
     <img className={styles.img} src="https://i.pinimg.com/736x/2c/b1/7d/2cb17dd5c3ed8cdaae022b888cc2b5b6.jpg"/>
</div>
<div className={styles.sec3}>
    <h3> we&apos;re proud of  </h3>
    <h2> our brands</h2>
    <div className={styles.brands}>
        <img src="https://i.pinimg.com/736x/bc/ef/32/bcef32035f6794644d68dc5146af2016.jpg"/>
        <img src="https://i.pinimg.com/736x/1b/64/21/1b6421ad38147077a87b1647879e650b.jpg"/>
        <img src="https://i.pinimg.com/736x/a2/f5/fc/a2f5fcc53ea23a29423ddb8d040e0710.jpg"/>
        <img src="https://i.pinimg.com/736x/5a/ac/88/5aac886fcf881dbfba5a0d87c80c3e4a.jpg"/>
        <img src="https://i.pinimg.com/736x/94/8e/7c/948e7c046a55e045950cfa222b015a03.jpg"/>
        <img src="https://i.pinimg.com/736x/19/59/5e/19595e71bb554c911df6091ea1a30bc2.jpg"/>
    </div>
    <p> our in-house brands were created to meet our promise of great quality at affordable prices. each one unique and each one bound by the same purpose - serving the beauty needs of all women.</p>
    </div>
    <div className={styles.sec4}>
        <h3> we&apos;re also home to</h3>
        <h2>1000+ iconic brands</h2>
        <div>
            <img className={styles.brand} src="https://i.pinimg.com/736x/54/ac/23/54ac23cb02bebff7d7a36f99046adb79.jpg"/>
        </div>
        <p>along with our own brands. you&apos;ll also find a huge array of well-known indian & international brands on colors. with thousands of products spanning various Categories, we ensure that every customer finds exactly what they need- whether it&apos;s a cult-favourite lipstick, a dermotologist-approved serum,or a</p>
</div>
<div className={styles.sec5}>
<div className={styles.part}>want to be a part of colors?</div>
<p>discover the world of opportunities waiting for you at colors, where your growth is our passion and your success is our celebration.</p>
<div className={styles.btn}>
    <button>join our team</button>
    <button>explore franchises</button>
</div>
</div>

<div className={styles.sec6}>
    <div className={styles.help}>
<RiCustomerService2Fill size={150}/>
<h3>help center</h3>
<p>got question? look no further browse FAQs or submit your query</p>
    </div>
<div className={styles.beauty}>
    <FcAssistant size={150} />
    <h3>beauty advisors</h3>
    <p>tell me what you are looking for and i will work my magic to help you find your perfect match.</p>
</div>
<div className={styles.secure}>
<RiSecurePaymentLine size={150}/>
<h3>100% secure payments</h3>
<p>all major credit&debit cards accepted</p>
</div>

</div>
<div className={styles.sec7}>
<h3>spotlight</h3>

 <iframe
     width="560"
     height="315"
     src="https://www.youtube.com/embed/9d04aCPDqg0?si=tUwI-p0_7mON2Xr3"
     title="YouTube video player"
     style={{ border: 0 }}
     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
     referrerPolicy="strict-origin-when-cross-origin"
     allowFullScreen
 ></iframe>
        </div>
       
</div>
    )
}