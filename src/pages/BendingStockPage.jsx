import "./stylesheets/ProductDetailPage.css"
import "./stylesheets/BendingStockPage.css"
import {useState} from "react";

function BendingStockPage({ stockData }) {
    const matList = stockData.map(d => d["material"])
    const [matIndex, setMatIndex] = useState( 0 )
    const shapeList = stockData[matIndex]["cross-sections"].map(s => s["shape"])
    const [shapeIndex, setShapeIndex] = useState( 0 );
    const diamList = stockData[matIndex]["cross-sections"][shapeIndex]["sizes"]
        .map(s => s["diam"])
    const priceList = stockData[matIndex]["cross-sections"][shapeIndex]["sizes"]
        .map(s => s["price"])
    let lenList = stockData[matIndex]["cross-sections"][shapeIndex]["sizes"]
        .map(s => s["len"])
    if (!lenList[0]) {
        lenList = ["3", "3 1/2", "4", "4 1/2",
            "5", "5 1/2", "6", "6 1/2",
            "7", "7 1/2", "8"];
    }

    return (
        <div className="product-details-container">
            <div className="product-details-text">
                <h1>Bending Stock</h1>

                <p>A great variety of goodies for both the beginner and advanced
                steel bender. Round, square, hex, stainless, brass, bolts, and
                    timber spikes. New things to be added as I find them. Enjoy!</p>

                <form className="bending-stock-form">
                    <div className="radio-group">
                        <div className="form-group">
                            <h3 className="group-title">Material</h3>
                            {
                                matList.map((m, i) =>
                                    <>
                                        <input type="radio"
                                               name="material"
                                               value={m}
                                               checked={matIndex === i}
                                               id={`material-${i}`}
                                               key={2 * i}
                                               onChange={() => {
                                                   setMatIndex(i)
                                                   setShapeIndex( 0 )
                                               }}
                                        />
                                        <label htmlFor={`material-${i}`}
                                               key={2 * i + 1}>
                                            {m}
                                        </label> <br/>
                                    </>)
                            }
                        </div>
                        <div className="form-group">
                            <h3 className="group-title">Type</h3>
                            {
                                shapeList.map((s, i) =>
                                    <>
                                        <input type="radio"
                                               name="shape"
                                               value={s}
                                               checked={shapeIndex === i}
                                               id={`shape-${i}`}
                                               key={2 * i}
                                               onChange={() => setShapeIndex(i)}
                                        />
                                        <label htmlFor={`shape-${i}`}
                                               key={2 * i + 1}>
                                            {s}
                                        </label> <br/>
                                    </>)
                            }
                        </div>
                        <div className="form-group">
                            <h3 className="group-title">Diameter</h3>
                            {
                                diamList.map((d, i) =>
                                    <>
                                        <input type="radio"
                                               name="diam"
                                               value={i}
                                               id={`diam-${i}`}
                                               key={2 * i}/>
                                        <label htmlFor={`diam-${i}`}
                                               key={2 * i + 1}>
                                            {d} in
                                        </label> <br/>
                                    </>)
                            }
                        </div>
                        <div className="form-group">
                            <h3 className="group-title">Length</h3>
                            {
                                lenList.map((l, i) =>
                                    <>
                                        <input type="radio"
                                               name="len"
                                               value={i}
                                               id={`len-${i}`}
                                               key={2 * i}/>
                                        <label htmlFor={`len-${i}`}
                                               key={2 * i + 1}>
                                            {l} in
                                        </label> <br/>
                                    </>)
                            }
                        </div>
                    </div>
                    <div className="form-group">
                        <h3 className="group-title">Quantity</h3>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default BendingStockPage