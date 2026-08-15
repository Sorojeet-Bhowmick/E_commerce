// frontend/src/admin/ProductList.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    let ignore = false;
    api
      .get("/products")
      .then((res) => {
        if (!ignore) {
          setProducts(res.data);
        }
      })
      .catch((err) => {
        console.error("Error loading products:", err);
      });
    return () => {
      ignore = true;
    };
  }, [trigger]);

  const deletedProduct = async (id) => {
    try {
      await api.delete(`/products/delete/${id}`);
      alert("Product deleted successfully!");
      setTrigger((prev) => prev + 1);
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Product List</h2>
        <Link
          to="/admin/products/add"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add New Product
        </Link>
      </div>
      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-200 px-4 p-2">Title</th>

            <th className="border border-gray-200 px-4 p-2">Price</th>

            <th className="border border-gray-200 px-4 p-2">Stock</th>
            <th className="border border-gray-200 px-4 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id} className="text-center">
              <td className="border border-gray-200 px-4 p-2">
                {product.title}
              </td>
              <td className="border border-gray-200 px-4 p-2">
                ${product.price}
              </td>
              <td className="border border-gray-200 px-4 p-2">
                {product.stock}
              </td>
              <td className="border border-gray-200 px-4 p-2">
                <div className="flex justify-center gap-4">
                  <Link
                    to={`/admin/products/edit/${product._id}`}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => deletedProduct(product._id)}
                    className="text-red-500 hover:underline cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
