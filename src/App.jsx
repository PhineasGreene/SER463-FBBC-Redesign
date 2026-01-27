import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import Header from "./components/Header.jsx";
import ProductListPage from "./pages/ProductListPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import products from "./products.json";

function App() {
  return (
      <>
          <BrowserRouter>
              <Header />
              <Routes>
                  <Route path="/products" element={<ProductListPage/>} />
                  <Route path="/about" element={<AboutPage/>} />
                  {
                      products.map(
                          (product, index) => (
                              <Route path={`/products/${product.url}`}
                                     key={index}
                                     element={<ProductDetailPage product={product}/>}/>
                          )
                      )
                  }
                  <Route path="*" element={<Navigate to="/products" />}/>
              </Routes>
          </BrowserRouter>
      </>
  )
}

export default App
