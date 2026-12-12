import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

const App = () => {
  const [productsData, setProductsData] = useState([]);
  const [show, setShow] = useState(false)

  let getProducts = async () => {
    let response = await fetch("https://fakestoreapi.com/products");
    let products = await response.json();
    setProductsData(products);
  };

  useEffect(() => {
    getProducts();
  }, []);

  let handleDelete = (id) => {
    let res = productsData.filter((val) => val.id !== id);
    setProductsData(res);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">

      <h1 className="text-3xl font-bold text-center mb-2">
        Product Store
      </h1>

      <p className="text-gray-400 text-center mb-8">
        Explore our products
      </p>

     <button
        onClick={() => setShow(true)}
        className='bg-blue-700 p-4 text-white rounded-xl mb-5 cursor-pointer'
      >
        Show Products
      </button>

      <div className="flex flex-wrap justify-center gap-6">

        {show && productsData.map((val) => {
          return (
            <ProductCard
              key={val.id}
              product={val}
              handleDelete={handleDelete}
            />
          );
        })}

      </div>

    </div>
  );
};

export default App;
