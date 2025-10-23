import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./Authcontext";
import { toast } from "react-toastify";

function Header() {
  const navigator = useNavigate();
  const { isLoggedin, setisLoggedin } = useContext(AuthContext);
  const handlelogout = () => {
    localStorage.removeItem("token");

    setisLoggedin(false);
    toast.info('You Logout Yet..!!')
    navigator("/login");
  };
  return (
    <div className="container-fluid py-3 bg-dark ">
      <div className="d-flex justify-content-between align-items-center">
        <h2 className="mb-0 text-light">Note Taking App</h2>

        <Link to="/" className="hLink text-light me-3">
          🛖 Home
        </Link>
        <Link to="/note-lists" className="hLink text-light me-3">
          👀 See Notes
        </Link>
        <Link to={"/notes-form"} className="hLink text-light me-3">
          {" "}
          ➕Create-notes{" "}
        </Link>

        {isLoggedin ? (
          <button className="btn btn-danger" onClick={handlelogout}>
            Logout
          </button>
        ) : (
          <div className="login-logout">
            <Link to={"/login"} className="btn btn-outline-primary me-2">
              Login
            </Link>
            <Link to={"/register"} className="btn btn-primary">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
export default Header;
