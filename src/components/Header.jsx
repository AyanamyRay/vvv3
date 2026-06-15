import { Container, Nav, Navbar } from "react-bootstrap"
import { NavLink } from "react-router";
export default function Header () {
    return (
<Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Сайт</Navbar.Brand>
          <Nav className="me-auto">
            <NavLink className="nav-link" to="/">Главная</NavLink>
            <NavLink className="nav-link" to="/Login">Войти</NavLink>
          </Nav>
        </Container>
      </Navbar>

      
    );
}