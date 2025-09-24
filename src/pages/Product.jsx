import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";  
import CartContext from "../context/CartContext";

function Product() {
  const { id } = useParams(); // product id
  const [product, setProduct] = useState(null); 
  const { user } = useAuth();
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  // loading product
  if (!product) {
    return <p className="mt-20 text-center text-gray-600">Loading product...</p>;
  }

  // add to cart
  const handleAddToCart = () => {
    if (!user) {
      navigate("/login");
    } else {
      addToCart(product);
      alert(`${product.title} added to cart ✅`);
    }
  };

  return (
    <div className="mt-20 px-6 md:px-12 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="rounded-lg shadow-lg w-full h-80 object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <p className="text-green-600 text-2xl font-bold mb-4">
            ${product.price}
          </p>
          <p className="text-gray-700 mb-6">{product.description}</p>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;