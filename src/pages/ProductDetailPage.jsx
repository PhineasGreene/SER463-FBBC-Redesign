import Slideshow from "../components/Slideshow.jsx";
import "./stylesheets/ProductDetailPage.css"
import {useState} from "react";
import {Link} from "react-router-dom";

function Spec({ specData }) {
    return (
        <>
            {specData.name}: {specData.value} <br/>
        </>
    )
}

function Details({ product, cart }) {
    const price = product["price"]
    const description = product["description"]
    const specs = product["specs"]

    return (
        <>
            <p className="product-price">
                {price} <br/>
                <button onClick={() => cart.add(product.name, product.nprice)}>Add to cart</button>
            </p>

            <p className="product-description">
                {description}
            </p>

            {
                specs ?
                    <p className="product-specs">
                        {specs.map((spec, index) =>
                            (<Spec key={index} specData={spec} />))}
                    </p> : null
            }
        </>
    )
}

function VariatedDetails({ product, variationIndex, setVariation, cart }) {
    const description = product["description"]
    const vList = product["variations"]
    const vNamesList = vList.map(variation => variation["name"])
    const vName = vNamesList[variationIndex]
    const vPrice = vList[variationIndex]["price"]
    const vNumPrice = vList[variationIndex]["nprice"]
    const vDescription = vList[variationIndex]["description"]
    const vSpecs = vList[variationIndex]["specs"] || []

    function handleVariationChange(event) {
        setVariation(
            product["variations"]
                .map(v => v.name)
                .indexOf(event.target.value)
        )
    }

    return (
        <>
            <p className="product-description">
                {description}
            </p>

            <label className="variation-select-label"
                   htmlFor="variation-input">
                Select Variation:
            </label>
            <select id="variation-input"
                    onChange={handleVariationChange}>
                {
                    vNamesList.map((name, index) =>
                        (<option key={index} value={name}>
                            {name}
                        </option>))
                }
            </select> <br/>

            <button onClick={() => cart.add(product.name + " (" + vName + ")", vNumPrice)}>Add to cart</button>

            <h2 className="variation-name">
                {vName}
            </h2>

            <p className="product-price">
                {vPrice}
            </p>

            <p className="product-description">
                {vDescription}
            </p>

            <p className="product-specs">
                {
                    vSpecs.map((spec, index) =>
                        (<Spec key={index} specData={spec}/>))
                }
            </p>

            {
                product.name == "Bender's Pads" ? <>
                    <h3>Next Steps</h3>
                    <p>Want to take your grip, wrist power & bending ability farther than you thought possible? Do you want to be
                    "the freak that bends nails"? Learn the way, find the path, and reach your goals with the <a href="https://www.thegripauthority.com/bending.htm">Grip Authority"
                    by the Diesel Crew!</a>
                    </p>
                    <h3>Records</h3>
                    <p>
                        FBCC Kings of Steel is the certification for FBBC benders! Visit the <Link to={"/records"}>records page</Link> for more!
                    </p>
                </> : null
            }
        </>
    )
}

function ProductDetailPage({ product, cart }) {
    const [variationIndex, setVariation] = useState(0)

    let images, details

    if (product["variations"] === undefined) {
        images = product["images"]
        details = Details({ product, cart })
    } else {
        images = product["variations"][variationIndex]["images"]
        details = VariatedDetails(
            { product, variationIndex, setVariation, cart },
        )
    }

    return (
        <div className="product-details-container">
            { images ? <Slideshow images={images}/> : null }

            <div className="product-details-text">
                <h1 className="product-name">{product["name"]}</h1>

                {details}
            </div>
        </div>
    )
}

export default ProductDetailPage;