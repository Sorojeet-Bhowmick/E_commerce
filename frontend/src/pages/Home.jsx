import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";
import "../pages/Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    let ignore = false;
    api
      .get(`/products?search=${search}&category=${category}`)
      .then((response) => {
        if (!ignore) {
          setProducts(response.data);
        }
      })
      .catch((err) => {
        console.error("Error loading products:", err);
      });
    return () => {
      ignore = true;
    };
  }, [search, category]);

  const addTocart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please log in to add items to your cart.");
      return;
    }
    const response = await api.post(`/cart/add`, { userId, productId });
    const items = response.data.cart?.items || [];
    const total = items.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem("cartCount", total);
    window.dispatchEvent(new CustomEvent("cartUpdated", { detail: total }));
  };
  return (
    <div className="p-6">
      {/*Search */}

      <div className="mb-4 flex gap-3">
        <input
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-1/2"
        />

        {/*Category Filter*/}

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Categories</option>
          <option value="Laptop">Laptop</option>
          <option value="Mobile">Mobile</option>
          <option value="Tablets">Tablets</option>
        </select>
      </div>
      {/*Products Grid*/}

      <div className="grid grid-cols-2 md:grid-cols-4  gap-5">
        {products.map((product) => (
          <div key={product._id} className="border p-3 rounded shadow ">
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="border p-3 rounded shadow hover: shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-40 object-contain bg-white rounded"
              />
              <h2 className="mt-2 font-semibold text-lg">{product.title}</h2>

              <p className="text-gray-600">${product.price}</p>
            </Link>
            <button
              onClick={() => addTocart(product._id)}
              className="mt-2 w-full bg-blue-500 text-white px-3 py-2 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
