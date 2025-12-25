// import React from "react";
// import { useParams } from "react-router-dom";

// const ProductDetails = () => {
//   const { id } = useParams();

//   return (
//     <div className="container py-5">
//       <h2 className="text-center mb-3">Product Details</h2>

//       <p className="text-center">
//         Product ID: <strong>{id}</strong>
//       </p>

//       <div className="text-center mt-4">
//         <p>Craft idea will come here</p>
//         <p>Price will come here</p>

//         <button className="btn btn-dark mt-3">
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;
// import { useParams } from "react-router-dom";
// import { products } from "../data/products";
// import { CartContext } from "../context/CartContext";

// const ProductDetails = () => {
//   const { id } = useParams();

//   const product = products.find(
//     (item) => item.id === Number(id)
//   );

//   if (!product) {
//     return <h2 className="text-center">Product not found</h2>;
//   }

//   return (
//     <div className="container py-5">
//       <div className="row align-items-center">
//         <div className="col-md-6">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="img-fluid rounded"
//           />
//         </div>

//         <div className="col-md-6">
//           <h2>{product.name}</h2>
//           <h4 className="my-3">₹ {product.price}</h4>
//           <p>{product.description}</p>

//           <button className="bs-btn mt-3">
//             Add to Cart
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { products } from "../data/products";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-detail">
  <div className="product-info">
    <h2>{product.name}</h2>
    <p className="price">₹ {product.price}</p>
    <p>{product.description}</p>

    <button className="add-cart-btn" onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  </div>

  <div className="product-image">
    <img src={product.image} alt={product.name} />
  </div>
</div>

  );
};

export default ProductDetail;
