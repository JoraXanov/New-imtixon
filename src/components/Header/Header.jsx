import React from 'react'
import "./Header.css"

function Header() {
  return (
    <div className='header-contaner'>
     
     
    
    


          <div className="header-box">
             <div className="header-logo"  data-aos="fade-right">
           <h1>CHOP.CO</h1>
       </div>


       <ul className='header-ul' data-aos="fade-down">
        <li>Shop</li>
        <li>On Sale</li>
        <li>New Arrivals</li>
        <li>Brands</li>
       </ul>

        <div className="header-btn" data-aos="zoom-in">
             <img src="src/assets/icons/Frame (1).png" alt="bu yerda rasm bor" />
          <input type="text" placeholder='Search for products...' />

        </div>

          <div className="header-icons" data-aos="fade-left">
            <img src="src/assets/icons/Frame (2).png" alt=" bu yerda rasm bor" />
                <img src="src/assets/icons/Frame (3).png" alt=" bu yerda rasm bor" />
          </div>
          </div>
      
    </div>
    
  )
}

export default Header