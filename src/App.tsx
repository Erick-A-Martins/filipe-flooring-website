import { Route, Routes } from "react-router";
import { Contact, Gallery, Home, Materials, Reviews, Services } from "./pages";
import { MainLayout } from "./layouts";

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="services" element={<Services />} />
                <Route path="gallery" element={<Gallery />} />
                <Route path="our-materials" element={<Materials />} />
                <Route path="reviews" element={<Reviews />} />
                <Route path="contact" element={<Contact />} />
            </Route>
        </Routes>
    )
}

export default App
