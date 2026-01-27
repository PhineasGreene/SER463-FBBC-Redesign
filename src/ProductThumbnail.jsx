import "./ProductThumbnail.css"

function ProductThumbnail({ product }) {
    const image_url = `images/${product.thumbnail ?  product.thumbnail : product.images[0]}`

    return (
        <>
            <div className="product-thumbnail-container">
                <img className="thumbnail-image" src={image_url} alt={product.name}/>

                <span className="product-name">{product.name}</span>
            </div>
        </>
    )
}

export default ProductThumbnail