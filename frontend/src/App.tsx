import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddProductPage from "./pages/AddProductPage";
import EditProductPage from "./pages/EditProductPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">
        <nav className="bg-white border-b border-slate-200 px-6 py-4 mb-8">
          <div className="max-w-3xl mx-auto flex justify-between items-center">
            <span className="font-bold text-indigo-600">Discount Store</span>
            <div className="flex gap-4 text-sm font-medium">
              <Link to="/" className="text-slate-600 hover:text-indigo-600">Products</Link>
              <Link to="/add" className="text-slate-600 hover:text-indigo-600">+ Add Product</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-3xl mx-auto px-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/add" element={<AddProductPage />} />
            <Route path="/edit/:id" element={<EditProductPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
