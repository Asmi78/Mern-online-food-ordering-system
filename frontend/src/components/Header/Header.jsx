import React from 'react'
import './Header.css'

const Header = () => {

  const scrollToMenu = () => {
    const menuSection = document.getElementById('food-display');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Order Your Favourite Food Here</h2>
        <p>
          Discover a world of flavor with our hand-picked dishes,
          crafted from the freshest ingredients to delight your taste buds
          and make every meal memorable.
        </p>
        <button onClick={scrollToMenu}>View Menu</button>
      </div>
    </div>
  )
}

export default Header
