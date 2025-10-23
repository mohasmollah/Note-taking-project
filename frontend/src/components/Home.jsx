import { useContext } from "react";
import { AuthContext } from "./Authcontext";
import { useNavigate } from "react-router";

function Home() {
  const navigator = useNavigate()
  const {isLoggedin, setisLoggedin} = useContext(AuthContext)
  const handleCreateNote = ()=>{
    if(isLoggedin){
      navigator('notes-form/')
    }else{
      navigator('login/')
    }
  }
  return (
    <div className="px-4 py-5 my-5 text-center text-light bg-dark main-c">
     
      <h1 className="display-5 fw-bold text-body-emphasis">Create Your Note</h1>
      <div className="col-lg-6 mx-auto">
    
        <p className="lead mb-4">
          Quickly design and customize responsive mobile-first sites with
          Bootstrap, the world’s most popular front-end open source toolkit,
          featuring Sass variables and mixins, responsive grid system, extensive
          prebuilt components, and powerful JavaScript plugins.
        </p>

      </div>
      <button className ="btn btn-primary" onClick={handleCreateNote}>Create Notes</button>
    </div>
  );
}
export default Home