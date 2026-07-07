import React from "react";
import prod2 from "../../assets/img/prod2.jpg";
import prod3 from "../../assets/img/prod3.jpg";
import product1 from "../../assets/img/product1.jpg";
const Card = () => {
  return (
    <div className="card-wrapper">
      <div class="card">
        <img src={prod2} class="card-img-top" alt="..." />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">
            Some quick example text to build on the card title and make up the
            bulk of the card’s content.
          </p>
          <div className="btn-wrapper d-flex">
            <button type="button" class="btn btn-primary btn-wrapper">
              Add to bucket{" "}
            </button>
          </div>
        </div>
      </div>

      <div class="card">
        <img src={prod3} class="card-img-top" alt="..." />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">
            Some quick example text to build on the card title and make up the
            bulk of the card’s content.
          </p>
          <div className="btn-wrapper d-flex">
            <button type="button" class="btn btn-primary btn-wrapper">
              Add to bucket{" "}
            </button>
          </div>
        </div>
      </div>

      <div class="card">
        <img src={product1} class="card-img-top" alt="..." />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">
            Some quick example text to build on the card title and make up the
            bulk of the card’s content.
          </p>
          <button type="button" class="btn btn-primary btn-wrapper">
            Add to bucket{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
