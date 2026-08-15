// frontend/src/pages/ProductDetail.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams, Link } from "react-router";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    setError(false);
    api
      .get(`/products/${id}`)
      .then((res) => {
        if (!ignore) {
          setProduct(res.data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error loading product details:", err);
        if (!ignore) {
          setError(true);
          setIsLoading(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
          <div className="h-72 sm:h-96 bg-gray-200 rounded-xl" />
          <div className="space-y-4">
            <div className="h-3 bg-gray-200 rounded w-1/4" />
            <div className="h-7 bg-gray-200 rounded w-3/4" />
            <div className="h-5 bg-gray-200 rounded w-1/3" />
            <div className="h-24 bg-gray-200 rounded" />
            <div className="h-12 bg-gray-200 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <svg
          className="w-14 h-14 text-gray-300 mx-auto mb-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
          />
        </svg>
        <h1 className="text-lg font-semibold text-gray-800">
          Product not found
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          It may have been removed, or the link might be broken.
        </p>
        <Link
          to="/"
          className="inline-block mt-6 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to all products
        </Link>
      </div>
    );
  }

  const inStock = product.stock > 0;
  const lowStock = inStock && product.stock <= 5;

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav className="text-xs sm:text-sm text-gray-500 mb-6 flex items-center gap-1.5 flex-wrap">
          <Link to="/" className="hover:text-gray-700 transition">
            Home
          </Link>
          <span>/</span>
          {product.category && (
            <>
              <Link
                to={`/?category=${encodeURIComponent(product.category)}`}
                className="hover:text-gray-700 transition"
              >
                {product.category}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-gray-700 truncate max-w-[200px]">
            {product.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
          {/* Image column */}
          <div className="md:sticky md:top-6 md:self-start">
            <div className="border border-gray-200 rounded-xl bg-gray-50 flex items-center justify-center h-72 sm:h-96 overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-contain p-6"
              />
            </div>
          </div>

          {/* Details column */}
          <div className="flex flex-col">
            {product.category && (
              <span className="text-xs font-medium tracking-wide text-blue-600 uppercase mb-2">
                {product.category}
              </span>
            )}

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 leading-snug">
              {product.title}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                ${product.price}
              </span>
            </div>

            {/* Stock status */}
            <div className="mt-3">
              {inStock ? (
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                    lowStock ? "text-amber-600" : "text-green-600"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      lowStock ? "bg-amber-500" : "bg-green-500"
                    }`}
                  />
                  {lowStock
                    ? `Only ${product.stock} left in stock`
                    : "In stock"}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  Out of stock
                </span>
              )}
            </div>

            <hr className="my-6 border-gray-200" />

            {/* Description */}
            {product.description && (
              <div>
                <h2 className="text-sm font-semibold text-gray-900 mb-2">
                  About this item
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            {/* Spacer pushes buy box down on tall description, sticky footer on mobile */}
            <div className="flex-1" />

            {/* Buy box */}
            <div className="mt-8 sm:static sticky bottom-0 left-0 right-0 bg-white sm:bg-transparent border-t sm:border-t-0 border-gray-200 -mx-4 sm:mx-0 px-4 sm:px-0 py-4 sm:py-0">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  disabled={!inStock}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-6 py-3 rounded-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  {inStock ? "Add to Cart" : "Out of Stock"}
                </button>
                <button
                  disabled={!inStock}
                  className="flex-1 bg-gray-900 hover:bg-gray-800 active:bg-gray-950 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-6 py-3 rounded-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { useParams } from "react-router";

// export default function ProductDetail() {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     let ignore = false;
//     api
//       .get(`/products/${id}`)
//       .then((res) => {
//         if (!ignore) {
//           setProduct(res.data);
//         }
//       })
//       .catch((err) => {
//         console.error("Error loading product details:", err);
//         if (!ignore) {
//           setError(true);
//         }
//       });
//     return () => {
//       ignore = true;
//     };
//   }, [id]);

//   if (error) {
//     return (
//       <div className="p-6 text-center text-red-600 font-semibold">
//         Product not found or an error occurred.
//       </div>
//     );
//   }

//   if (!product) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="p-6 max-w-3xl mx-auto">
//       <img
//         src={product.image}
//         alt={product.title}
//         className="w-full h-40 object-contain bg-white rounded"
//       />
//       <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
//       <p className="text-gray-700 mt-2">{product.description}</p>
//       <p className=" text-xl font-semibold mt-4">${product.price}</p>

//       <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
//         Add to Cart
//       </button>
//     </div>
//   );
// }
