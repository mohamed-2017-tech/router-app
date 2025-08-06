import React from 'react'
import { useLocation, useNavigate,Link } from "react-router-dom"
function About() {
   const navigate=useNavigate()
   const location =useLocation()
console.log("🚀 ~ file: About.js ~ line 5 ~ About ~ history", location);

  return (
    <div>
       <nav>
       <Link to="/products">Products</Link> 
       <Link to="/category">category</Link>
     </nav>
     <br></br>
      <h1>About</h1>
     
       <button className="btn btn-info" onClick={()=>navigate("/products") }>Go to products</button>
    </div>
  )
}

export default About