import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home"
import AboutUs from "./pages/AboutUs"
import Services from "./pages/Services"
import Contact from "./pages/Contact"
import { Route, Routes } from "react-router-dom"

function App() {
  return (
    <>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/o-nama" element={<AboutUs />} />
            <Route path="/usluge" element={<Services />} />
            <Route path="/kontakt" element={<Contact />} />
        </Route>
        </Routes>
    </>
  )
}

export default App