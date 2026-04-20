import ProductThumbnail from "../components/ProductThumbnail.jsx";
import "./stylesheets/ProductListPage.css"
import {useState} from "react";

function ProductListPage({ products }) {
    const [filter, setFilter] = useState({
        pin: true,
        bell: true,
        bend: true,
        other: true,
        discontinued: false
    })

    console.log(filter);

    return (
        <>
            <h1 className="page-title">Products</h1>

            <div className="filters">
                <form onSubmit={(event) => {
                    event.preventDefault()
                    setFilter({
                        pin: event.target.pin.value,
                        bell: event.target.bell.value,
                        bend: event.target.bend.value,
                        other: event.target.other.value,
                        discontinued: event.target.discontinued.value
                    })}}>
                    <h3>Filter</h3>
                    <label>Pin Loaded</label> <input type="checkbox" name="pin" defaultChecked/>
                    <label>Barbells/Dumbbells</label> <input type="checkbox" name="bell" defaultChecked/>
                    <label>Steel Bending</label> <input type="checkbox" name="bend" defaultChecked/>
                    <label>Other</label> <input type="checkbox" name="other" defaultChecked/>
                    <label>Show Discontinued Products</label> <input type="checkbox" name="discontinued"/> <br/>
                    <input type="submit" value="Apply Filter"/>
                </form>
            </div>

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