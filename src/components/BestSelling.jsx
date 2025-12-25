import React from "react";
import woodImg from "../assets/wood.jpg";
import canvaImg from "../assets/paper1.jpg";
import nameImg from "../assets/paint1.jpg";
import fridgeImg from "../assets/ac1.jpg";
import { useNavigate } from "react-router-dom";


const products = [
  {
    name: "Wooden Product",
    image: woodImg,
  },
  {
    name: "Canvas",
    image: canvaImg,
  },
  {
    name: "Name Plate",
    image: nameImg,
  },
  {
    name: "Fridge Magnet",
    image: fridgeImg,
  },
];

export default function BestSelling() {
  const navigate = useNavigate();

  return (
    <section className="best-selling py-5">
      <div className="container">

        {/* TOP TEXT */}
        <h2 className="bs-title text-center">
          Bring Your Creativity With <br />
          <span>Best Online Art & Craft Store</span>
        </h2>

        <h3 className="bs-title text-center">Best Selling Collection</h3>
        <p className="bs-subtitle text-center">
          Looking for an exclusive product, have a glance at our product
        </p>

        {/* CARDS */}
        <div className="bs-cards-grid">

          <div className="bs-card">
            <img src={woodImg} alt="Wooden Product" />
            <h4>Wooden Product</h4>
            <button className="bs-btn" onClick={() => navigate("/category/wood")}>
              Buy Now
            </button>
          </div>

          <div className="bs-card">
            <img src={canvaImg} alt="Canvas" />
            <h4>Paper Crafts</h4>
            <button className="bs-btn" onClick={() => navigate("/category/paper")}>
              Buy Now
            </button>
          </div>

          <div className="bs-card">
            <img src={nameImg} alt="Name Plate" />
            <h4>Painting</h4>
            <button className="bs-btn" onClick={() => navigate("/category/painting")}>
              Buy Now
            </button>
          </div>

          <div className="bs-card">
            <img src={fridgeImg} alt="Fridge Magnet" />
            <h4>Acrylic</h4>
            <button className="bs-btn" onClick={() => navigate("/category/acrylic")}>
              Buy Now
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}