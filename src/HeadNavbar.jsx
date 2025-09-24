import { Navbar, Nav, Container } from "react-bootstrap";  // 👈 Container included
import { NavLink } from "react-router-dom";

import logo from "./assets/yoga_logo.png";
function HeadNavbar() {
   return (
    <Navbar bg="light" variant="light " expand="lg" fixed="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/"><img src={logo} alt="logo"/></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/about">About</Nav.Link>
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
            <Nav.Link as={NavLink} to="/services">Services</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default HeadNavbar;