import ProductThumbnail from "./ProductThumbnail.jsx";
import products from "./products.json";
import "./ProductPage.css"

function ProductPage() {
    return (
        <>
            <h1>Products</h1>

            <div className="product-list-container">
                {
                    products.map(
                        (product, index) =>
                            (<ProductThumbnail product={product} key={index} />
                    ))
                }
            </div>
        </>
    )
}

export default ProductPage