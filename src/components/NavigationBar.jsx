
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { Link, useLocation } from "react-router-dom"

const NavigationBar = ({ className }) => {
  const navTheme = {
    "/": "text-white drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)",
    "/about": "text-on-surface-container",
  }
  const location = useLocation()
  const textColor = navTheme[location.pathname] || "text-on-surface-container"
  console.log('location', location.pathname)
  console.log('color', textColor)

  return (
    <Navbar fluid rounded className={`bg-surface-container ${className} shadow-lg`}>
      <NavbarToggle />
      <NavbarCollapse>
        {/* <NavbarLink href="#" active>
          <p className={`${textColor}`}>Home + Prediction</p>
        </NavbarLink> */}
        <NavbarLink as={Link} to="/">
          <p className={`${textColor}`}>Prediction</p>
        </NavbarLink>
        {/* <NavbarLink as={Link} href="#">
          <p className={`${textColor}`}>About</p>
        </NavbarLink> */}
        
        {/* <NavbarLink href="#">
          <p className={`${textColor}`}>Pricing</p>
        </NavbarLink>
        <NavbarLink href="#">
          <p className={`${textColor}`}>Contact</p>
        </NavbarLink> */}
        {/* <NavbarLink href="#">Services</NavbarLink>
        <NavbarLink href="#">Pricing</NavbarLink>
        <NavbarLink href="#">Contact</NavbarLink> */}
      </NavbarCollapse>
    </Navbar>
  );
}

export default NavigationBar