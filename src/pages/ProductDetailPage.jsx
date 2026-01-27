import Slideshow from "../components/Slideshow.jsx";

function ProductDetailPage({ product}) {
    return (
        <>
            <div className="product-details-container">
                <h1 className="product-name">{product.name}</h1>
                <Slideshow images={product.images} />
            </div>
        </>
    )
}

export default ProductDetailPage;