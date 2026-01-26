import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom"
import ProductPage from "./ProductPage.jsx";
import Header from "./Header.jsx";

function App() {
  return (
      <>
          <Header/>
          <BrowserRouter>
              <Routes>
                  <Route path="/products" element={<ProductPage/>} />
              </Routes>
          </BrowserRouter>
      </>
  )
}

export default App
