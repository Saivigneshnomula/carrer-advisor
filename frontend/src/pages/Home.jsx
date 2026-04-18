import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container text-center mt-5">

      <h1 className="text-primary fw-bold">
        Welcome to Career Advisor
      </h1>

      <p className="text-muted mt-3">
        Get personalized career guidance easily.
      </p>

      <div className="mt-4">

        <Link to="/register" className="btn btn-primary me-3">
          Get Started
        </Link>

        <Link to="/login" className="btn btn-outline-primary">
          Login
        </Link>

      </div>

    </div>
  );
}

export default Home;