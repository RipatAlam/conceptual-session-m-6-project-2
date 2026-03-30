import React, { useState } from "react";
import { toast } from "react-toastify";

const ModelCard = ({ model, carts, setCarts }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscription = () => {
    setIsSubscribed(!isSubscribed);
    

    const alreadySubscribed = carts.find((cartItem) => cartItem.id === model.id);
    if (alreadySubscribed) {
      toast.info("You are already subscribed to this model.");
      return;
    }


    setCarts([...carts, model]);
    toast.success("Subscribed Successfully!");
  };

  return (
    <div className="shadow-lg rounded-lg border overflow-hidden border-zinc-300">
      <div className="flex justify-center items-center h-56 bg-zinc-200">
        <img className="w-40 h-40 object-contain" src={model.image} alt="" />
      </div>

      <div className="p-4 space-y-5">
        <h3 className="text-2xl font-bold">{model.title}</h3>
        <p>{model.description}</p>
        <div>
          <p className="font-bold">$ {model.price}/month</p>
        </div>
        <button
          onClick={handleSubscription}
          className="btn w-full bg-red-500 text-white rounded-lg mt-4"
        >
          {isSubscribed ? "Subscribed" : "Subscribe Now"}
        </button>
      </div>
    </div>
  );
};

export default ModelCard;
