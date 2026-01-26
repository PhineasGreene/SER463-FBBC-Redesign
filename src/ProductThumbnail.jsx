function ProductThumbnail({ product }) {
    const image_url = `images/${product.thumbnail ?  product.thumbnail : product.images[0]}`

    return (
        <>
            <div className="product-thumbnail-container">
                <img src={image_url} alt={product.name}></img>

                <span className="product-name">{product.name}</span>
            </div>
        </>
    )
}

export default ProductThumbnail