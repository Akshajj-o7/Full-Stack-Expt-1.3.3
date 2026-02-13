function ProductCard({ name, price, inStock, image }) {
  return (
    <div className="w-64 bg-white p-4 rounded-xl shadow-lg">

      <img
  src={image}
  alt={name}
  className="h-40 w-full object-contain mb-3"
/>

      <h2 className="text-lg font-semibold">{name}</h2>

      <p className="text-gray-700 font-medium">
        ${price.toFixed(2)}
      </p>

      <span
        className={`inline-block mt-2 px-3 py-1 text-sm rounded-full
        ${inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
      >
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default ProductCard;
