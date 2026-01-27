import "./stylesheets/ProductThumbnail.css"
import {Link} from "react-router-dom";

function ProductThumbnail({ product }) {
    const image_url = `/images/${product.thumbnail ?  product.thumbnail : product.images[0]}`

    return (
        <>
            <div className="product-thumbnail-spacer">
                <Link to={`/products/${product.url}`}>
                    <div className="product-thumbnail-container">
                        <img className="thumbnail-image"
                             src={image_url}
                             alt={product.name}/>

                        <span className="product-name">{product.name}</span>
                    </div>
                </Link>
            </div>
        </>
    )
}

export default ProductThumbnail