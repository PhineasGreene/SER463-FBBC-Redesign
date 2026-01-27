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

function ProductDetailPage({ product}) {
    const [v, setV] = useState(0)
    const hasVariations = product["variations"] !== undefined

    const var_names = hasVariations ?
            product["variations"].map((variation) => (variation["name"])) : []
    const images = hasVariations ?
        product["variations"][v]["images"] : product["images"]
    const price = hasVariations ?
        product["variations"][v]["price"] : product["price"]
    const var_description = hasVariations ?
        product["variations"][v]["description"] : null
    const specs = hasVariations ?
        product["variations"][v]["specs"] : product["specs"]

    function handleVariationChange(event) {
        setV(var_names.indexOf(event.target.value))
    }

    return (
        <>
            <div className="product-details-container">
                <Slideshow images={images} />
                <div className="product-details-text">
                    <h1 className="product-name">{product["name"]}</h1>

                    {
                        hasVariations ?
                            (
                                <>
                                    <p className="product-description">
                                        {product.description}
                                    </p>

                                    <label className="variation-select-label"
                                           htmlFor="variation-input">
                                        Select Variation:
                                    </label>
                                    <select id="variation-input"
                                            onChange={handleVariationChange}>
                                        {
                                            var_names.map((name, index) =>
                                                (<option key={index} value={name}>
                                                    {name}
                                                </option>))
                                        }
                                    </select>

                                    <h2 className="variation-name">
                                        {var_names[v]}
                                    </h2>

                                </>
                            )
                            : null
                    }

                    <p className="product-price">
                        {price}
                    </p>

                    <p className="product-description">
                        {hasVariations ? var_description : product["description"]}
                    </p>

                    <p className="product-specs">
                        {
                            specs.map((spec, index) =>
                                    (<Spec key={index} specData={spec} />))
                        }
                    </p>
                </div>
            </div>
        </>
    )
}

export default ProductDetailPage;