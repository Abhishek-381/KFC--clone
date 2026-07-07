import Slider from "../../Components/Slider";
import Card from "../../Components/Card";

const Home = () => {
  return (
    <div className="home-wrapper">
      <Slider />
      <div className="lead-text">
        <h2>Browse Menu Categories</h2>
      </div>

      <div className="row  my-2 mx-2">
        <div className="col my-2 mx-2">
          <Card />
        </div>

        <div className="col my-2 mx-2 ">
          <Card />
        </div>

        <div className="col-md-4 ">
          <Card />
        </div>
      </div>

      <div className="lead-text">
        <h2>save more as you order</h2>
      </div>

      {/* <Slider /> */}
    </div>
  );
};

export default Home;
