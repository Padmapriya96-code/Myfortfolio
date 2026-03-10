import React from 'react'
import  "./style.css"
function Projects() {
  return (
   <section id="projects" className='section'>
    <h2 className='section-title'>Projects</h2>
    <div className='grid'>
        <div className='card'>
    <h3>HRMS project with multitenant architecture</h3>
    <p>A comprehensive human resources management system designed with a multitenant architecture to serve multiple organizations efficiently.
        The project includes features such as employee management, attendance tracking, payroll processing, and performance evaluation.
        The multitenant architecture allows for data isolation and customization for each tenant while sharing common resources, ensuring scalability and cost-effectiveness.</p>
        <p>Technologies used: C#, ASP.NET Core, React.js, SQL Server</p>
    </div>
    <div className='card'>
    <h3>Ecommerce Website</h3>
    <p>A modern e-commerce website built with a focus on user experience and performance. The site includes features such as product browsing, shopping cart functionality, and a secure checkout process.</p>
    <p>Technologies used: C#, ASP.NET Core, React.js, SQL Server</p>
    </div>
    <div className='card'>
    <h3>Online Educational Course</h3>
    <p>A comprehensive online educational platform designed to provide high-quality learning experiences with responssive features. </p>
    <p>Technologies used: C#, ASP.NET, SQL Server</p>
    </div>
    <div className='card'>
    <h3>Food delivery website</h3>
    <p>A modern food delivery platform designed to provide a seamless ordering experience.It is a responsive website.</p>
    <p>Technologies used: C#, ASP.NET Core, React.js, SQL Server</p>
    </div>
    </div>
    </section>
  )
}

export default Projects