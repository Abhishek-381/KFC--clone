import Card from "../../Components/Card";

const Product = () => {
  return (
    <div className="product-wrapper">
      <div className="product-iner pt-5">
        <div className="row">
          <div className="col-md-4 mb-5">
            <Card />
          </div>

          <div className="col-md-4 mb-5">
            <Card />
          </div>
          <div className="col-md-4  mb-5">
            <Card />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
