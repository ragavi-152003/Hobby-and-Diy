import React from "react";
// import { useParams } from "react-router-dom";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";


import wood1 from "../assets/wood1.jpg";
import wood2 from "../assets/wood2.jpg";
import wood3 from "../assets/wood3.jpg";
import wood4 from "../assets/wood4.jpg";
import wood5 from "../assets/wood5.jpg";
import wood6 from "../assets/wood6.jpg";
import wood from "../assets/wood.jpg";
import wood7 from "../assets/wood7.jpg";
import wood8 from "../assets/wood8.jpg";
import wood9 from "../assets/wood9.jpg";


import paper1 from "../assets/paper1.jpg";
import paper2 from "../assets/paper2.jpg";
import paper3 from "../assets/paper3.jpg";
import paper4 from "../assets/paper4.jpg";
import paper5 from "../assets/paper5.jpg";
import paper6 from "../assets/paper6.jpg";
import paper7 from "../assets/paper7.jpg";
import paper8 from "../assets/paper8.jpg";
import paper9 from "../assets/paper9.jpg";
import paper10 from "../assets/paper10.jpg";


import paint1 from "../assets/paint1.jpg";
import paint2 from "../assets/paint2.jpg";
import paint3 from "../assets/paint3.jpg";
import paint4 from "../assets/paint4.jpg";
import paint5 from "../assets/paint5.jpg";
import paint6 from "../assets/paint6.jpg";
import paint7 from "../assets/paint7.jpg";
import paint8 from "../assets/paint8.jpg";
import paint9 from "../assets/paint9.jpg";
import paint10 from "../assets/paint10.jpg";


import ac1 from "../assets/ac1.jpg";
import ac2 from "../assets/ac2.jpg";
import ac3 from "../assets/ac3.jpg";
import ac4 from "../assets/ac4.jpg";
import ac5 from "../assets/ac5.jpg";
import br1 from "../assets/br1.jpg";
import br2 from "../assets/br2.jpg";
import br3 from "../assets/br3.jpg";
import br4 from "../assets/br4.jpg";
import br5 from "../assets/br5.jpg";

const categoryImages = {
  wood: [wood1, wood2,wood3,wood4,wood5,wood6,wood,wood7,wood8,wood9],
  paper: [paper1,paper2,paper3,paper4,paper5,paper6,paper7,paper8,paper9,paper10],
  painting: [paint1, paint2,paint3, paint4,paint5, paint6,paint7, paint8,paint9, paint10],
  acrylic:[ac1,ac2,ac3,ac4,ac5,br1,br2,br3,br4,br5], 
};

const Category = () => {
  const { name } = useParams(); // wood, paper, painting, acrylic
  const navigate = useNavigate();

  // filter products by category
  const categoryProducts = products.filter(
    (product) => product.category === name
  );

  return (
    <div className="container py-5">
      <h2 className="text-center text-capitalize mb-4">
        {name} Products
      </h2>

      <div className="row">
        {categoryProducts.map((product) => (
          <div className="col-12 col-sm-6 col-md-3 mb-4" key={product.id}>
            <div className="bs-card">
              <img
                src={product.image}
                alt={product.name}
                className="category-img"
              />

              <button
                className="bs-btn"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;