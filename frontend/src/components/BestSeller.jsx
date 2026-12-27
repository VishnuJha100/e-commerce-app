import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const bestSellers = products.filter((item) => item.bestSeller).slice(0, 5);

  return (
    <section className="my-14">
      <div className="text-center py-6 text-2xl sm:text-3xl">
        <Title text1="BEST" text2="SELLERS" />
        <p className="w-full sm:w-2/3 lg:w-1/2 m-auto text-xs sm:text-sm text-neutral-500 mt-1">
          Community favorites rated highest for performance, durability, and everyday value.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-7 mt-4">
        {bestSellers.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            name={item.name}
            image={item.image}
            price={item.price}
            category={item.category}
            subCategory={item.subCategory}
          />
        ))}
      </div>
    </section>
  );
};

export default BestSeller;
