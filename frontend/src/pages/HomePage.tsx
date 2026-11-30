import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = () => {
    fetch("http://localhost:5050/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:5050/api/products/${id}`, {
      method: "DELETE",
    });
    loadProducts();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Inventory</h1>
      <p className="text-sm text-slate-500 mb-6">
        Loaded directly from <code className="bg-slate-200 px-1 rounded">Data/products.json</code> via .NET 11 MVC
      </p>

      {loading ? (
        <p className="text-slate-500">Loading products from .NET API...</p>
      ) : products.length === 0 ? (
        <div className="bg-white p-6 rounded-xl border border-slate-200 text-slate-500">
          No items in products.json yet. Click "+ Add Product" to create one!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {products.map((item) => (
            <div key={item.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                  {item.category}
                </span>
                <h2 className="text-lg font-semibold text-slate-800 mt-2">{item.name}</h2>
                <p className="text-xl font-bold text-emerald-600 mt-2">CHF {item.price.toFixed(2)}</p>
              </div>
              <div className="flex gap-3 mt-4 pt-3 border-t border-slate-100 text-sm">
                <Link
                  to={`/edit/${item.id}`}
                  className="text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-700 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}