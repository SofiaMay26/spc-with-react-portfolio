import React from "react";

function ProductCarousel({ category }) {
  return (
    <div className="product-carousel text-center py-8">
      <h3 className="text-2xl font-semibold mb-4">
        {category.charAt(0).toUpperCase() + category.slice(1)} Products
      </h3>
      <p className="text-gray-500">Product carousel coming soon...</p>
    </div>
  );
}

export default ProductCarousel;
