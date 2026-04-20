import "./stylesheets/CartPage.css"

function CartPage({ cart }) {
    if (cart.items.length === 0)
        return <>
            <h1>Cart</h1>
            <p>Your cart is empty.</p>
        </>

    return (
        <>
            <div className="heading-container">
                <h1 className>Cart</h1>
            </div>
            <div className="cart-container">

            <table>
                <thead>
                <tr>
                    <th>Item</th>
                    <th>Price</th>
                </tr>
                </thead>
                <tbody>
                {
                    cart.items.map((item, index) => (
                        <tr>
                            <td key={index * 2}>{item.name}</td>
                            <td key={index * 2 + 1}>${item.price}</td>
                        </tr>
                    ))
                }
                <tr>
                    <td>Total</td>
                    <td>${cart.total}</td>
                </tr>
                </tbody>
            </table>
            </div>

            <div className="heading-container">
                <h1>Checkout</h1>
            </div>
            <div className="order-container">
            <form>
                <h3>Billing Information</h3>
                <input type="text" name="fullname" placeholder="Full Name" required/>
                <input type="email" name="email" placeholder="Email Address" required/>
                <input type="text" name="address" placeholder="Address" required/>
                <input type="text" name="city" placeholder="City" required/>

                <div className="row">
                    <input type="text" name="state" placeholder="State" required/>
                    <input type="text" name="zip" placeholder="ZIP Code" required/>
                </div>

                <h3>Payment Details</h3>
                <input type="text" name="cardname" placeholder="Name on Card" required/>
                <input type="text" name="cardnumber" placeholder="Card Number" required/>

                <div className="row">
                    <input type="text" name="exp" placeholder="MM/YY" required/>
                    <input type="text" name="cvv" placeholder="CVV" required/>
                </div>

                <button type="submit">Complete Purchase</button>
            </form>
            </div>

            <div className="order-container" style={{marginTop: '10px'}}>
                <h1>Notice</h1>
                <h2>Shipping Times</h2>
                In stock items will ship within 3-5 business days. Made to order items will ship within 7-14 business days.
                <h2>Communications</h2>
                We attempt to check all e-mail and other communications multiple times a day; however, we both work full-time jobs outside of our home and it is not always reasonable to expect that we can check communications on days that we work outside of the home.  We apologize for delays in communication as they come up.
                <h2>Refunds</h2>
                If you must return a product for any reason, we will refund the total amount for the order minus the original shipping.  You will be responsible for return shipping.  If the reason for your return is due to an error on our part then we will cover return shipping.  Your refund will process after return receipt of the item.
                The refund will be returned to you in the form of payment that you issued.  For example:  if you used paypal then a refund will be given through paypal or if you used a check/money order than a refund will be given through check/money order.If you cancel an order before it is shipped then we will refund the total payment including shipping.
                <h2>International Shipping</h2>
                International packages lost due to the post office will not be replaced till the package is declared lost by the post office and the insurance money is paid back.
            </div>
        </>
    )
}

export default CartPage
