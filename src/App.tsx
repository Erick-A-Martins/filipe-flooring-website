import { Route, Routes } from "react-router";
import { Contact, Home, Materials, Services } from "./pages";
import { MainLayout } from "./layouts";

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="services" element={<Services />} />
                <Route path="our-materials" element={<Materials />} />
                <Route path="contact" element={<Contact />} />
            </Route>
        </Routes>
    )
}

export default App
