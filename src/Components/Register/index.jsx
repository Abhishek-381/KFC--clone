import React from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";

const Register = () => {
  return (
    <>
      <Header />
      <div className="lead-text">
        <h2>Let’s Sign In or Create account with your phone number!</h2>
      </div>

      <div className="register-wrapper ">
        \
        <p>
          Already Register?/ <a href="">Login</a>
        </p>
        <form className="row g-3">
          <div className="col-md-12">
            <label for="inputEmail4" className="form-label">
              Email
            </label>
            <input type="email" className="form-control" id="inputEmail4" />
          </div>
          <div className="col-md-12">
            <label for="inputPassword4" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="inputPassword4"
            />
          </div>

          <div className="col-12">
            {/* <div className="form-check">
      <input className="form-check-input" type="checkbox" id="gridCheck"/>
      <label className="form-check-label" for="gridCheck">
        Check me out
      </label>
    </div> */}
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-primary">
              Login Now
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Register;
