import React, { useState, useEffect } from 'react';

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const CX = import.meta.env.VITE_SEARCH_ENGINE_ID;

const SmartImage = ({ keyword, className }) => {
  const [img, setImg] = useState('');
  
  useEffect(() => {
    const cache = localStorage.getItem(`img_${keyword}`);
    if (cache) { setImg(cache); return; }

    fetch(`https://www.googleapis.com/customsearch/v1?key=${API_KEY}&cx=${CX}&q=${keyword} official render&searchType=image&num=1`)
      .then(res => res.json())
      .then(data => {
        const link = data.items?.[0]?.link || 'https://via.placeholder.com/300';
        setImg(link);
        localStorage.setItem(`img_${keyword}`, link);
      });
  }, [keyword]);

  return <img src={img || 'https://via.placeholder.com/300'} alt={keyword} className={className} />;
};
export default SmartImage;