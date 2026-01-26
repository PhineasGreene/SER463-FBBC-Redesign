import ProductThumbnail from "./ProductThumbnail.jsx";
import products from "./products.json";

function ProductPage() {
    return (
        <>
            <h1>Products</h1>

            {
                products.map(
                    (product, index) => (<ProductThumbnail product={product} key={index} />
                ))
            }
        </>
    )
}

export default ProductPage