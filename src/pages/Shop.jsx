import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // Fetch Products
  useEffect(() => {
    fetch(
      selectedCategory
        ? `https://dummyjson.com/products/category/${selectedCategory}`
        : "https://dummyjson.com/products?limit=20"
    )
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error("Error fetching products:", err));
  }, [selectedCategory]);

  // Fetch Categories
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        console.log("Categories API response:", data); 
        setCategories(data);
      })
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  return (
    <div className="mt-20 px-6 md:px-12">
      {/* Shop */}
      <h1 className="text-4xl font-bold mb-10 text-center">Shop</h1>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row justify-center items-center mb-10 ">

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full md:w-1/4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => {
            const value = typeof cat === "string" ? cat : cat.slug;
            const label =
              typeof cat === "string"
                ? cat.charAt(0).toUpperCase() + cat.slice(1)
                : cat.name;
            return (
              <option key={value} value={value}>
                {label}
              </option>
            );
          })}
        </select>
      </div>

      {/* Products  */}
      {products.length === 0 ? (
        <p className="text-center text-gray-600">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="rounded-md mb-4 w-full h-40 object-cover"
              />
              <h3 className="font-semibold text-lg mb-2">{product.title}</h3>
              <p className="text-green-600 font-bold mb-2">${product.price}</p>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {product.description}
              </p>
              <Link
                to={`/product/${product.id}`}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Shop;