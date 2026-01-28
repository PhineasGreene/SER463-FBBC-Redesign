import Slideshow from "../components/Slideshow.jsx";
import "./stylesheets/ProductDetailPage.css"
import {useState} from "react";

function Spec({ specData }) {
    return (
        <>
            {specData.name}: {specData.value} <br/>
        </>
    )
}

function Details({ product }) {
    const price = product["price"]
    const description = product["description"]
    const specs = product["specs"]

    return (
        <>
            <p className="product-price">
                {price}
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

function VariatedDetails({ product, variationIndex, setVariation }) {
    const description = product["description"]
    const vList = product["variations"]
    const vNamesList = vList.map(variation => variation["name"])
    const vName = vNamesList[variationIndex]
    const vPrice = vList[variationIndex]["price"]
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
            </select>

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
        </>
    )
}

function ProductDetailPage({ product}) {
    const [variationIndex, setVariation] = useState(0)

    let images, details

    if (product["variations"] === undefined) {
        images = product["images"]
        details = Details({ product })
    } else {
        images = product["variations"][variationIndex]["images"]
        details = VariatedDetails(
            { product, variationIndex, setVariation },
        )
    }

    return (
        <>
            <div className="product-details-container">
                { images ? <Slideshow images={images}/> : null }

                <div className="product-details-text">
                    <h1 className="product-name">{product["name"]}</h1>

                    {details}
                </div>
            </div>
        </>
    )
}

export default ProductDetailPage;