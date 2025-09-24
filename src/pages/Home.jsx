import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/heroImage.jpeg";
import { FaShippingFast, FaLock, FaUndo, FaHeadset } from "react-icons/fa";

function Home() {
  const [products, setProducts] = useState([]);
// 6 products
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="mt-20">
       {/* Hero section  */}
      <section className="relative px[80px]">
        <div
          className="h-[70vh] bg-cover bg-center rounded-b-lg overflow-hidden w-full object-cover shadow-lg"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        >
          {/*   photo style  */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      </section>

      <section className="mt-[30px] px[80px]">
        {/*  text and button  */}
          <div className="relative h-full flex flex-col justify-center items-center px-10 md:px-20 text-black">
           
            <h1 className="text-3xl md:text-5xl font-bold mb-4 ">
                 Discover the Best Deals Online    
            </h1>
              <p className="text-lg md:text-xl mb-6 max-w-xl">        
                Explore a wide range of products tailored to your needs. Shop smart, save more, 
                and enjoy a seamless shopping experience.
              </p>
               <Link
              to="/shop"
              className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition "
            >
              Shop Now
            </Link>
          </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white px-[40px]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Featured Products</h2>

          {products.length === 0 ? (
            <p className="text-gray-600">Loading products...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="rounded-md mb-4 w-full h-48 object-cover"
                  />
                  <h3 className="font-semibold text-lg mb-2">
                    {product.title}
                  </h3>
                  <p className="text-green-600 font-bold mb-2">
                    ${product.price}
                  </p>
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
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl font-bold mb-12">Why Choose Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaShippingFast className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">
                Enjoy fast and free shipping on all orders without any hidden
                costs.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaLock className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">
                Your transactions are 100% safe with our encrypted payment
                system.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaUndo className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
              <p className="text-gray-600">
                Not satisfied? Return your product easily within 30 days.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <FaHeadset className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">
                Our team is here to help you anytime, day or night.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;