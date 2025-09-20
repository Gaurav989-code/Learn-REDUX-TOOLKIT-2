import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { remove } from "../store/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.cart);

  const removeItem = (id) => {
    dispatch(remove(id));
  };

  return (
    <div>
      <h3 className="text-center text-3xl">Your Cart</h3>
      <div>
        {products.map((product, index) => (
          <div key={index} className=" w-full ">
            <div className="bg-white w-[100%] flex items-center justify-between border border-gray-400 mt-2 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[12vw]">
              <div className="flex items-center gap-10">
                <img
                  className="product-image w-[50px] h-[50px] "
                  src={product.image}
                  alt=""
                />
                <h1>{product.title}</h1>
              </div>
              <div className="flex gap-10">
                <p className="font-bold text-2xl">{product.price}</p>
                <button
                  onClick={() => removeItem(product.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;
