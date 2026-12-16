import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Navbar(){
  const [active,setActive]=useState("home")
    const navigate =useNavigate();

    function handleHomeClick(){
        navigate("/home");
        setActive("home")
    }
function handleAboutClick(){
navigate("/about");
setActive("about")


}
    return(
        <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
  <div className="container">
    <a className="navbar-brand" href="javascript:void(0)">React Tutorial</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="mynavbar">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <a className={active === "home" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={handleHomeClick}>Home</a>
        </li>
        <li className="nav-item">
          <a className={active === "about" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={handleAboutClick}>About</a>
        </li>
         <li className="nav-item">
          <a className={active === "gallery" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={()=>{navigate("/gallery")
            setActive("gallery")
          }}>Gallery</a>
        </li>
        <li className="nav-item">
          <a className={active === "properties" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={()=>{navigate("/properties")
            setActive("properties")
          }}>Properties</a>
        </li> 
          <li className="nav-item">
          <a className={active === "service" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={()=>{navigate("/service")
            setActive("service")
          }}>Service</a>
        </li> 
        <li className="nav-item">
          <a className={active === "contact" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={()=>{navigate("/contact")
            setActive("contact")
          }}>Contact</a>
        </li> 
         <li className="nav-item">
          <a className={active === "todo-list" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={()=>{navigate("/todo-list")
            setActive("todo-list")
          }}>Todo List</a>
        </li> 
         <li className="nav-item">
          <a className={active === "usestate" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={()=>{navigate("/usestate")
            setActive("usestate")
          }}>UseState</a>
        </li> 
         <li className="nav-item">
          <a className={active === "useeffect" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={()=>{navigate("/useeffect")
            setActive("useeffect")
          }}>UseEffect</a>
        </li> 
         <li className="nav-item">
          <a className={active === "useref" ? "nav-link active" : "nav-link"} href="javascript:void(0)" onClick={()=>{navigate("/useref")
            setActive("useref")
          }}>UseRef</a>
        </li> 
      </ul>
     
    </div>
  </div>
</nav>
    )
}


export default Navbar