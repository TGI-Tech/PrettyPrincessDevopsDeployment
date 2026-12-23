import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

const NavBar = () => {
  const { count } = useCart();
  return (
    <Navbar collapseOnSelect expand="md" variant="dark" className="shop-nav">
      <Container>
        <Navbar.Brand as={Link} to="/">Pretty Princess</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/catalog" eventKey="catalog">Catalog</Nav.Link>
            <Nav.Link as={NavLink} to="/orders" eventKey="orders">Orders</Nav.Link>
            <Nav.Link as={NavLink} to="/cart" eventKey="cart">Cart ({count})</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
