import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import "./App.css"
import Header from "./components/Header.jsx";
import ProductListPage from "./pages/ProductListPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import BendingStockPage from "./pages/BendingStockPage.jsx";
import RecordPage from "./pages/RecordPage.jsx";
import products from "./products.json";
import stockData from "./stock.json"
import Cart from "./Cart.js"
import {useState} from "react";
import CartPage from "./pages/CartPage.jsx";

function App() {
    const [cart] = useState(new Cart())

    return (
      <>
          <BrowserRouter>
              <Header />
              <Routes>
                  <Route path="/products"
                         element={
                            <ProductListPage products={products} />
                         }
                  />
                  <Route path="/cart" element={<CartPage cart={cart}/>} />
                  <Route path="/about" element={<AboutPage products={products}/>} />
                  <Route path="/records" element={<RecordPage/>} />
                  {
                      products.filter(p => !p.custom)
                          .map((product, index) => (
                              <Route path={`/products/${product.url}`}
                                     key={index}
                                     element={<ProductDetailPage product={product} cart={cart} /> } ></Route>
                          )
                      )
                  }
                  <Route path="/products/bending-stock"
                         element={<BendingStockPage stockData={stockData}/>}
                  />
                  <Route path="*" element={<Navigate to="/products" />}/>
                  <Route path="/" element={<Navigate to="/about" />}/>
              </Routes>
          </BrowserRouter>
      </>
)
}

export default App
