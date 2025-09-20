import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add } from "../store/cartSlice";
import { fetchProducts, STATUSES } from "../store/productSlice";

const Products = () => {
  // const [products, setProducts] = useState([]);

  const dispatch = useDispatch();

  const { data: products, status } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProducts());
    // const fetchProducts = async () => {
    //   const response = await fetch("https://fakestoreapi.com/products");
    //   const data = await response.json();
    //   console.log(data);
    //   setProducts(data);
    // };
    // fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    dispatch(add(product));
  };

  if (status === STATUSES.LOADING) {
    return <h2>Loading...</h2>;
  }

  if (status === STATUSES.ERROR) {
    return <h2>Something went wrong!</h2>;
  }
  return (
    <div>
      <div className="products w-full min-h-screen grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[12vw] mt-10 py-4 ">
        {products.map((product, index) => (
          <div
            className="product w-[250px] h-[350px] shadow-lg rounded-lg bg-white p-4 m-2"
            key={index}
          >
            <div className="flex flex-col justify-center items-center gap-2">
              <img
                src={product.image}
                className="w-[150px] h-[150px] object-contain  "
                alt=""
              />
              <h2>{product.title}</h2>
              <p>${product.price}</p>
              <button
                onClick={() => handleAddToCart(product)}
                className="bg-blue-500  text-white py-1 px-3 rounded-lg"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
