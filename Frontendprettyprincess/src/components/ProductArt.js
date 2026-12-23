import React from 'react';

const shapes = {
  bag: <><path d="M38 50v-8a22 22 0 0 1 44 0v8" /><path className="fill" d="M24 50h72l7 48H17z" /><path d="M52 66h16" /></>,
  belt: <><path className="fill" d="M10 50h100v20H10z" /><path d="M46 42h28v36H46zM60 60h22" /></>,
  wallet: <><path className="fill" d="M18 36h84v52H18z" /><path d="M72 54h30v16H72zM80 62h1" /></>,
  umbrella: <><path className="fill" d="M14 62a46 42 0 0 1 92 0c-8-7-15-7-23 0-8-7-15-7-23 0-8-7-15-7-23 0-8-7-15-7-23 0z" /><path d="M60 14v6M60 62v34a9 9 0 0 0 18 0" /></>,
  glasses: <><circle className="fill" cx="36" cy="64" r="19" /><circle className="fill" cx="84" cy="64" r="19" /><path d="M55 60q5-5 10 0M17 60l-6-12M103 60l6-12" /></>,
  hat: <><path className="fill" d="M36 72V46q24-20 48 0v26z" /><path className="fill" d="M10 76q50-14 100 0-50 18-100 0z" /><path d="M36 62q24 8 48 0" /></>,
  scarf: <><path className="fill" d="M34 26q26 20 52 0l6 16q-32 22-64 0z" /><path className="fill" d="M58 50h22v44H58z" /><path d="M62 94v9M69 94v9M76 94v9" /></>,
  watch: <><path className="fill" d="M48 14h24v92H48z" /><circle className="fill" cx="60" cy="60" r="26" /><path d="M60 46v14l10 6" /></>,
  necklace: <><path d="M24 20q4 56 36 58 32-2 36-58" /><path className="fill" d="M60 78l11 14-11 14-11-14z" /></>,
  ring: <><circle cx="60" cy="74" r="28" /><path className="fill" d="M46 24h28l9 11-23 18-23-18z" /><path d="M37 35h46" /></>,
  perfume: <><path className="fill" d="M30 48h60v54H30z" /><path className="fill" d="M48 18h24v18H48z" /><path d="M54 36v12M66 36v12M44 66h32v18H44z" /></>,
  lipstick: <><path className="fill" d="M44 62h32v42H44z" /><path d="M48 48h24v14H48z" /><path className="fill" d="M51 48V28l18-12v32z" /></>,
};

const ProductArt = ({ id }) => (
  <svg className="product-art" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    {shapes[id]}
  </svg>
);

export default ProductArt;
