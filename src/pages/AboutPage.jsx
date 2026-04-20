import "./stylesheets/AboutPage.css"
import ProductThumbnail from "../components/ProductThumbnail.jsx";

function AboutPage({ products }) {
    return (
        <div className="about-container">
            {/*<h1 >About</h1>*/}

            <h2>Fat Bastard Barbell Company</h2>
            <p>
                Makers of the industry's best specialty lifting equipment for grip and strength.
            </p>
            <h2>Updates</h2>
            <ul>
                <li>I will be offering FBBC merchandise coming up in the new year. If you have any requests for something please reach out to me.</li>
                <li>FBBC is now partnered with Grip N Bend to bring even more grip equipment to Canada. Check them out at.
                    <a href="http://www.gripnbend.ca/">http://www.gripnbend.ca/</a>
                </li>
                <li>David Horne has given FBBC the right to sell a limited supply of licensed world of grip stubs for the upcoming King Kong 2017. These stubs will count towards records and is the equivalent to the British version.</li>
                <li>Store is reopening under new management. Due to family and professional circumstances, Andrew is stepping down from the daily management and Shawn will be taking over. It has been a pleasure supporting the community for the last 9 years. Store is open.</li>
            </ul>
            <h2>Featured Products</h2>
            <div className="product-list-container">
                {
                    products.map(
                        (product, index) =>
                            (<ProductThumbnail product={product} key={index} style={{width:'150px'}}/>
                            ))
                }
            </div>
        </div>
    )
}

export default AboutPage