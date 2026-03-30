import React from "react";
import { toast } from "react-toastify";

const Cart = ({ carts, setCarts }) => {
  {
    /*const totalPrice = carts.reduce((sum, item) => sum + item.price, 0);*/
  }

  // Alternative way to calculate total price
  let totalPrice = 0;
  carts.forEach((item) => {
    totalPrice += item.price;
  });

  const handleCheckout = () => {
    setCarts([]);
    toast.success("Thank you for your purchase!");
  };


  const handleDelete = (item) => {
    const filteredCarts = carts.filter((cartItem) => cartItem.id !== item.id);
    setCarts(filteredCarts);
    toast.success("Item removed from cart!");
  }

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold">Your Cart</h1>

      {carts.length === 0 ? (
        <h2 className="text-2xl font-bold mt-10 text-center">Cart is empty</h2>
      ) : (
        <>
          {carts.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center gap-5 my-5 border border-zinc-300 rounded-4xl p-5"
            >
              <div className="flex items-center gap-5">
                <div>
                  <img
                    className="w-20 h-20 object-contain"
                    src={item.image}
                    alt=""
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  {/*<p>{item.description}</p>*/}
                </div>
              </div>

              <div className="flex items-center gap-5">
                <p className="font-bold text-2xl">$ {item.price}/month</p>
                <button onClick={() => handleDelete(item)} className="btn rounded-full var(--tw-bg-red)">X</button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center bg-black text-white text-2xl font-bold p-5 rounded-lg">
            <h2>Total</h2>
            <p>${totalPrice}</p>
          </div>

          <button
            onClick={handleCheckout}
            className="btn w-full bg-red-500 text-white rounded-lg text-2xl mt-4"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
