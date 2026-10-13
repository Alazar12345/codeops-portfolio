import { useNavigate } from "react-router-dom";
import "./Header.css";

function Header({ cartCount }) {
  const navigate = useNavigate();

  return (
    <header className="header">

      <div className="logo">
        <h1>Mesob House</h1>
        <p>Habesha Restaurant</p>
      </div>

      <nav className="navbar">

        <button 
          className="nav-button"
          onClick={() => navigate("/")}
        >
          Menu
        </button>

        <button 
          className="nav-button cart-button"
          onClick={() => navigate("/cart")}
        >
          Cart ({cartCount})
        </button>

      </nav>

    </header>
  );
}

export default Header;