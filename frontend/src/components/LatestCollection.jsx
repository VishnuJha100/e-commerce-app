import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const latestProducts = products.slice(0, 10);

  return (
    <section className="my-14">
      <div className="text-center py-6 text-2xl sm:text-3xl">
        <Title text1="LATEST" text2="COLLECTIONS" />
        <p className="w-full sm:w-2/3 lg:w-1/2 m-auto text-xs sm:text-sm text-neutral-500 mt-1">
          Freshly stocked gaming laptops, custom-feeling keyboards, and high-DPI mice built for creators, students, and gamers.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-7 mt-4">
        {latestProducts.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
            category={item.category}
            subCategory={item.subCategory}
          />
        ))}
      </div>
    </section>
  );
};

export default LatestCollection;
