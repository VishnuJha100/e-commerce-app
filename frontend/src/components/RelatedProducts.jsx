import React, { useContext, useMemo } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const RelatedProducts = ({ category, subCategory, currentId }) => {
  const { products } = useContext(ShopContext);

  const related = useMemo(() => {
    const sameCategory = products.filter((item) => item._id !== currentId && item.category === category);
    const exactMatch = sameCategory.filter((item) => item.subCategory === subCategory);
    const others = products.filter((item) => item._id !== currentId && item.category !== category);
    return [...exactMatch, ...sameCategory.filter((i) => !exactMatch.includes(i)), ...others].slice(0, 5);
  }, [products, category, subCategory, currentId]);

  if (related.length === 0) return null;

  return (
    <section className="my-20">
      <div className="text-center text-2xl sm:text-3xl py-4">
        <Title text1="RELATED" text2="PRODUCTS" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 mt-4">
        {related.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image}
            category={item.category}
            subCategory={item.subCategory}
          />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
