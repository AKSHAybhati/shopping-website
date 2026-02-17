import React, { useEffect, useState } from "react";
import axios, { all } from "axios";
import CreateProduct from "./CreateProduct";

const Products = () => {
  const [users, setUsers] = useState([]);
  const [showCreateProduct, setShowCreateProduct] = useState(false);
  const [category, setCategory] = useState("all");
  const [isActive, setIsActive] = useState(false);

  const fetchProducts = async () => {
    const res = await axios.get("https://fakestoreapi.com/products");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductCreated = () => {
    setShowCreateProduct(false);
    fetchProducts();
  };

  const filteredProducts =
  category === "all"
  ? users
  : users.filter((item)=> item.category.toLowerCase().includes(category.toLowerCase()));

  const getCategoryClass = (cat) =>
  `all px-4 py-1.5 rounded-full text-sm whitespace-nowrap cursor-pointer transition
   ${
     category === cat
       ? "bg-black text-white"
       : "bg-gray-100 hover:bg-gray-200"
   }`;


  return (
    <div className="px-4 sm:px-6 lg:px-12 xl:px-44 py-12 sm:py-16 lg:py-20 flex flex-col gap-8 sm:gap-12">
      <div className="topbar">
        <div className="heading text-2xl sm:text-3xl lg:text-4xl font-semibold">Our Products</div>
        <div className="totalItems flex flex-col sm:flex-row sm:justify-between gap-4 sm:gap-0">
          <div className="item text-gray-500 text-sm sm:text-base">{users.length} curated items</div>
          <div className="list flex flex-wrap gap-2 sm:gap-3 lg:gap-5 overflow-x-auto pb-2 sm:pb-0">
            <button
              type="button"
              className="all px-4 py-1.5 bg-black text-white rounded-full text-sm whitespace-nowrap hover:opacity-90 transition"
              onClick={() => setShowCreateProduct(true)}
            >
              Add Product
            </button>
            <div className={getCategoryClass("all")} onClick={()=>setCategory("all")}>All</div>
            <div className={getCategoryClass("Electronics")} onClick={()=>setCategory("Electronics")}>Electronics</div>
            <div className={getCategoryClass("Accessories")} onClick={()=>setCategory("Accessories")}>Accessories</div>
            <div className={getCategoryClass("Clothing")} onClick={()=>setCategory("Clothing")}>Clothing</div>
            <div className={getCategoryClass("Jewellery")} onClick={()=>setCategory("Jewellery")}>Jewellery</div>
          </div>
        </div>
      </div>

      {showCreateProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreateProduct(false)}>
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Add Product</h3>
              <button type="button" className="text-2xl leading-none text-gray-500 hover:text-black" onClick={() => setShowCreateProduct(false)}>×</button>
            </div>
            <CreateProduct onSuccess={handleProductCreated} onCancel={() => setShowCreateProduct(false)} />
          </div>
        </div>
      )}

      <div className="products grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
        {filteredProducts.map((user) => (
          <div key={user.id} className="first flex flex-col gap-3">
            <div className="image border-2 rounded-md overflow-hidden aspect-square">
              <img className="h-full w-full object-contain transition duration-300 hover:scale-110" src={user.image} alt={user.title} />
            </div>
            <div className="first flex justify-between">
              <div className="type text-gray-500 text-sm truncate">{user.category}</div>
              <div className="price font-bold">₹{user.price}</div>
            </div>
            <div className="first line-clamp-2 text-sm sm:text-base">{user.title}</div>
            <div className="first text-gray-500 text-sm line-clamp-2">{user.description}</div>
            <div className="first flex gap-2 text-xs items-center">
              <i className="bi bi-star-fill text-amber-400"></i>
              <div className="rating">{user.rating?.rate}</div>
              <div className="count text-gray-500">({user.rating?.count})</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
