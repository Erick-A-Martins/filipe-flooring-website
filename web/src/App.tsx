import { Route, Routes } from "react-router";
import { MainLayout } from "./layouts";
import { Contact, Gallery, Home, Materials, Reviews } from "@/pages";
import { lazy, Suspense } from "react";

const AdminReviews = lazy(() => import('@/pages/AdminReviews/AdminReviews'))

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="our-work" element={<Gallery />} />
                <Route path="our-lvp-colors" element={<Materials />} />
                <Route path="reviews" element={<Reviews />} />
                <Route path="contact" element={<Contact />} />
            </Route>
            <Route
                path="/admin/reviews"
                element={
                    <Suspense fallback={null}>
                        <AdminReviews />
                    </Suspense>
                }
            />
        </Routes>
    );
}

export default App;
