import React, { useContext, useState } from 'react'
import { assets } from '../assets/asset'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { useScrollReveal } from '../hooks/useScrollReveal'
const NavBar = () => {

  const [visible, setVisible] = useState(false);
  const [rollingNav, setRollingNav] = useState({ path: '', key: 0 });
  const { setShowSearch, getCartCount, logout, token, wishlist } = useContext(ShopContext);
  const navigate = useNavigate();
  const [logoRef, logoVisible] = useScrollReveal()
  const navItems = [
    { path: '/', label: 'Home', icon: '\u2302' },
    { path: '/collection', label: 'Collection', icon: '\u25a6' },
    { path: '/about', label: 'About', icon: 'i' },
    { path: '/contact', label: 'Contact', icon: '\u2709' },
  ];

  const rollNavIcon = (path) => {
    const key = rollingNav.key + 1;
    setRollingNav({ path, key });
    window.setTimeout(() => {
      setRollingNav((current) => current.key === key ? { ...current, path: '' } : current);
    }, 1800);
  };

  return (
    <div className='flex items-center justify-between pt-6 pb-5 font-medium'>


      <Link ref={logoRef} to='/' className={`logo-text text-3xl sm:text-4xl text-butter reveal-text ${logoVisible ? 'visible' : ''}`}>GLACÉ</Link>

      <ul className='hidden sm:flex gap-2 text-sm text-butter items-center'>
        {navItems.map(({ path, label, icon }) => (
          <NavLink key={path} to={path} onClick={() => rollNavIcon(path)} className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
            {({ isActive }) => (
              <>
                <span
                  key={rollingNav.path === path ? rollingNav.key : 0}
                  className={`nav-slot ${isActive ? 'is-active' : ''} ${rollingNav.path === path ? 'is-spinning' : ''}`}
                  aria-hidden='true'
                >
                  <span className='nav-slot-face'>{icon}</span>
                  <span className='nav-slot-face nav-slot-active-face'>{icon}</span>
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </ul>

      <div className='flex items-center gap-2 sm:gap-6'>

        <button type='button' onClick={() => { navigate('/collection'); setShowSearch(true) }} className='header-action' aria-label='Search products'>
          <img src={assets.search_icon} className='w-5 invert' alt="" />
        </button>

        <div className='group relative'>
          <button type='button' onClick={() => navigate(token ? '/order' : '/login')} className='header-action' aria-label={token ? 'View your orders' : 'Sign in'}>
            <img className='w-6 invert' src={assets.profile_icon} alt='' />
          </button>
          {/*------Drop down menu ----- */}

          <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
            <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-deepgreen border border-butter/30 text-butter rounded'>
              {token ? (
                <p onClick={() => navigate('/order')} className='cursor-pointer hover:text-butter/70'>Orders</p>
              ) : (
                <Link to='/login'> <p className='cursor-pointer hover:text-butter/70'>Log In</p></Link>
              )}
            </div>
          </div>
        </div>

        <Link to='/wishlist' className='header-action wishlist-action relative' aria-label={`Wishlist, ${wishlist.length} saved items`}>
          <span className='text-xl text-[#ffefb0]' aria-hidden='true'>❤️</span>
          {wishlist.length > 0 && <span className='absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-butter px-1 text-[10px] text-deepgreen'>{wishlist.length}</span>}
        </Link>

        <Link to='/cart' className='header-action relative' aria-label='Open shopping cart'>
          <img src={assets.cart_icon} className='w-8 min-w-5 invert' alt="" />
          <p className='absolute right-[-3px] bottom-[-2px] w-4 text-center leading-4 bg-butter text-deepgreen aspect-square rounded-full text-[10px]' aria-label={`${getCartCount()} items`}>{getCartCount()}</p>
        </Link>

        {token && (
          <button onClick={logout} className='hidden md:inline-flex items-center justify-center bg-butter text-deepgreen rounded-md px-4 py-2 hover:bg-butter/90 transition'>Logout</button>
        )}

        <button
          type='button'
          onClick={() => setVisible(true)}
          className='mobile-menu-trigger sm:hidden'
          aria-label='Open navigation menu'
          aria-expanded={visible}
          aria-controls='mobile-navigation'
        >
          <img src={assets.menu_icon} className='w-7 invert' alt='' />
        </button>


      </div>
      {/*sidebar menu for small screen*/}


      <div className={`mobile-nav-backdrop ${visible ? 'is-open' : ''}`} onClick={() => setVisible(false)} aria-hidden='true' />
      <aside
        id='mobile-navigation'
        className={`mobile-nav-panel ${visible ? 'is-open' : ''}`}
        aria-label='Mobile navigation'
        aria-hidden={!visible}
      >
        <button type='button' onClick={() => setVisible(false)} className='mobile-nav-back'>
          <img className='h-4 rotate-180 invert' src={assets.dropdown_icon} alt='' />
          <span>Back</span>
        </button>
        <nav className='mobile-nav-links'>
          {navItems.map(({ path, label }) => (
            <NavLink key={path} onClick={() => setVisible(false)} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} to={path}>
              {label}
            </NavLink>
          ))}
          <NavLink onClick={() => setVisible(false)} className='mobile-nav-link' to={token ? '/order' : '/login'}>
            {token ? 'My orders' : 'Sign in'}
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className='mobile-nav-link' to='/wishlist'>❤️ Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ''}</NavLink>
          {token && (
            <button type='button' onClick={() => { logout(); setVisible(false); }} className='mobile-nav-link mobile-nav-logout'>
              Logout
            </button>
          )}
        </nav>
      </aside>



    </div>
  )
}

export default NavBar
