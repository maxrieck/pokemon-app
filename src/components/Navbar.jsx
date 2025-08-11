import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Image from 'react-bootstrap/Image';


function Navigation({ handleReset }) {

  return (

    <Navbar expand="lg" className="navbar" bg='danger' data-bs-theme="dark">
      <Container>
        <Navbar.Brand onClick={handleReset} href="#home">
            <Image style={{width: '65px'}} src="src/assets/poke_icon.png" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={handleReset} href="#link" className="fs-2 active">Pokemon Database</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

  );
}

export default Navigation;