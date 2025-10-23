import { useRef, useState, useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useNavigate } from "react-router";
import { AuthContext } from "./Authcontext";
import { toast } from "react-toastify";
function Register() {
  const { isLoggedin, setisLoggedin } = useContext(AuthContext);
  const [error, seterror] = useState({});
  const [loding, setloding] = useState(false);
  const navigator = useNavigate();
  const username = useRef();
  const email = useRef();
  const password = useRef();
  const registersub = async (e) => {
    e.preventDefault();
    setloding(true);
    const userdata = {
      username: username.current.value,
      email: email.current.value,
      password: password.current.value,
    };
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/register/",
        userdata
      );
      seterror({});
      
      localStorage.setItem("token", response.data.token);
      setisLoggedin(true);
      navigator("/");
      toast.success("Create Account Successfully ..!!");
    } catch (error) {
      toast.error('Somethig You Make Wrong..!!')
      seterror(error.response.data);
    } finally {
      setloding(false);
    }
  };

  return (
    <form className="rgs-form" onSubmit={registersub}>
      <h2 className="text-light">Create Your Account</h2>
      <div className="mb-3 text-light">
        <label htmlFor="exampleInputUsername" className="form-label">
          Username
        </label>
        <input
          type="text"
          className="form-control"
          id="exampleInputUsername"
          placeholder="Enter Your Username Here"
          ref={username}
        />
      </div>
      <small>
        {error.username && <div className="text-danger">{error.username}</div>}
      </small>

      <div className="mb-3 text-light">
        <label htmlFor="exampleInputEmail1" className="form-label">
          Email address
        </label>
        <input
          type="email"
          className="form-control"
          id="exampleInputEmail1"
          placeholder="Enter Your Email Here"
          ref={email}
        />
      </div>
      <small>
        {error.email && <div className="text-danger">{error.email}</div>}
      </small>
      <div className="mb-3 text-light">
        <label htmlFor="exampleInputPassword1" className="form-label">
          Password
        </label>
        <input
          type="password"
          className="form-control"
          id="exampleInputPassword1"
          placeholder="Enter Your Password Here"
          ref={password}
        />
      </div>
      <small>
        {error.password && <div className="text-danger">{error.password}</div>}
      </small>

      <div className="d-flex justify-content-center">
        {loding ? (
          <button type="submit" className="btn btn-primary">
            <FontAwesomeIcon icon={faSpinner} spin /> Please wait..
          </button>
        ) : (
          <button type="submit" className="btn btn-primary">
            Register
          </button>
        )}
      </div>
    </form>
  );
}
export default Register;
