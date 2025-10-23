import axios from "axios";
import { useContext, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router";
import { AuthContext } from "./Authcontext";
import { toast } from "react-toastify";

function Login() {
  const { isLoggedin, setisLoggedin } = useContext(AuthContext);
  const [loding, setloding] = useState(false);
  const [error, seterror] = useState({});
  const username = useRef();
  const password = useRef();
  const navigator = useNavigate();
  const handlelogin = async (e) => {
    setloding(true);
    e.preventDefault();
    const userdata = {
      username: username.current.value,
      password: password.current.value,
    };
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        userdata
      );

      username.current.value = "";
      password.current.value = "";
      seterror({});
      localStorage.setItem("token", response.data.token);
      setisLoggedin(true);
      navigator("/");
      toast.success("Login Successfully ..!!");
    } catch (error) {
      console.error(error);
      seterror(error.response.data);
      toast.error("This User is Not Exist..!!");
    } finally {
      setloding(false);
    }
  };

  return (
    <form className="rgs-form" onSubmit={handlelogin}>
      <h2 className="text-light">Login Your Account</h2>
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
        {error.message && <div className="text-danger">{error.message}</div>}
      </small>
      <div className="d-flex justify-content-center">
        {loding ? (
          <button type="submit" className="btn btn-primary">
            <FontAwesomeIcon icon={faSpinner} spin /> Please wait..
          </button>
        ) : (
          <button type="submit" className="btn btn-primary">
            Login
          </button>
        )}
      </div>
    </form>
  );
}
export default Login;
