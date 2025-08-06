import { Navbar,Nav,Container } from "react-bootstrap"

function Header() {
 
  return (
    <div>
    <Navbar bg="light" data-bs-theme="light">
        <Container>
          <Navbar.Brand href="/">SHOP</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="/about">About</Nav.Link>
            <Nav.Link href="/category">Category</Nav.Link>
            <Nav.Link href="/login">Login</Nav.Link>
            <Nav.Link href="/products">Product</Nav.Link>
            <Nav.Link href="/user">user</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
     
    </div>
  )
}

export default Header