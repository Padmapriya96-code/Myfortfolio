import React from 'react'
import  "./style.css"
function Navbar() {
  return (
    <nav style={{display:"flex",justifyContent:"space-between",padding:"20px",
        background:"linear-gradient(90deg, #4f46e5, #06b6d4)",color:"#fff"
    }}>
        <h2>Padmapriya B</h2>
      <div>
       <a href="#about" style={{margin:"10px",color:"white"}}>About</a>
       <a href="#skills" style={{margin:"10px",color:"white"}}>Skills</a>
       <a href="#projects" style={{margin:"10px",color:"white"}}>Projects</a>
       <a href="#contact" style={{margin:"10px",color:"white"}}>Contact</a>
      </div>
    </nav>
  )
}

export default Navbar