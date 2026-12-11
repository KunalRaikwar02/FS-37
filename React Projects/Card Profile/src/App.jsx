import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

const App = () => {
  const [productsData, setProductsData] = useState([]);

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

      <div className="flex flex-wrap justify-center gap-6">

        {productsData.map((val) => {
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
