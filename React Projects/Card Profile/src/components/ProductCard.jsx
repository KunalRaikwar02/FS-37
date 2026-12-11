
import React from "react";

const ProductCard = ({ product, handleDelete }) => {

  return (
    <div className="bg-white text-gray-900 w-64 p-4 rounded-xl flex flex-col gap-3">

      <div className="bg-gray-100 rounded-lg p-3">
        <img
          className="w-full h-40 object-contain"
          src={product.image}
          alt={product.title}
        />
      </div>

      <h1 className="text-base font-semibold line-clamp-2">
        {product.title}
      </h1>

      <p className="text-xl font-bold text-green-700">
        ${product.price}
      </p>

      <button
        onClick={() => handleDelete(product.id)}
        className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg cursor-pointer"
      >
        Delete
      </button>

    </div>
  );
};

export default ProductCard;
