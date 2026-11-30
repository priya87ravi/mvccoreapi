import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddProductPage from "./pages/AddProductPage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem("jwt_token"));

  const handleLogout = () => {
    localStorage.removeItem("jwt_token");
    setToken(null);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100">
        <nav className="bg-white border-b border-slate-200 px-6 py-4 mb-8">
          <div className="max-w-3xl mx-auto flex justify-between items-center">
            <span className="font-bold text-indigo-600">.NET 11 + React JWT Store</span>
            <div className="flex items-center gap-4 text-sm font-medium">
              <Link to="/" className="text-slate-600 hover:text-indigo-600">Products</Link>
              {token ? (
                <>
                  <Link to="/add" className="text-slate-600 hover:text-indigo-600">+ Add Product</Link>
                  <button onClick={handleLogout} className="text-red-500 hover:text-red-700">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg">
                  Login
                </Link>
              )}
            </div>
          </div>
        </nav>

        <main className="max-w-3xl mx-auto px-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage onLogin={setToken} />} />
            <Route
              path="/add"
              element={token ? <AddProductPage /> : <Navigate to="/login" />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
