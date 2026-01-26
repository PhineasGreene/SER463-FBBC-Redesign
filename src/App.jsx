import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import Header from "./Header.jsx";
import ProductPage from "./ProductPage.jsx";
import AboutPage from "./AboutPage.jsx";

function App() {
  return (
      <>
          <BrowserRouter>
              <Header />
              <Routes>
                  <Route path="/products" element={<ProductPage/>} />
                  <Route path="/about" element={<AboutPage/>} />
                  <Route path="*" element={<Navigate to="/products" />}/>
              </Routes>
          </BrowserRouter>
      </>
  )
}

export default App
