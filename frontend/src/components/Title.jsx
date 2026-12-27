import React from 'react';

const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex gap-2.5 items-center mb-2">
      <p className="text-neutral-500 font-display tracking-wide">
        {text1} <span className="text-neutral-900 font-semibold">{text2}</span>
      </p>
      <span className="w-8 sm:w-12 h-[2px] bg-neutral-900 rounded-full" />
    </div>
  );
};

export default Title;
