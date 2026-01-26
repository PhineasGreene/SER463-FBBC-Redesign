import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom"
import ProductPage from "./ProductPage.jsx";

function App() {
  return (
      <>
          <BrowserRouter>
              <Routes>
                  <Route path="/products" element={<ProductPage/>} />
              </Routes>
          </BrowserRouter>
      </>
  )
}

export default App
