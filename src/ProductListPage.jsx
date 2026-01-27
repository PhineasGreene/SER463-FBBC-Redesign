import ProductThumbnail from "./ProductThumbnail.jsx";
import products from "./products.json";
import "./ProductListPage.css"

function ProductListPage() {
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

export default ProductListPage