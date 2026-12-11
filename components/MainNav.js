import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { useAtom } from "jotai";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { readToken, removeToken } from "@/lib/authenticate";
import { favouritesAtom } from "@/store";

export default function MainNav() {
  const router = useRouter();
  const { asPath } = router;
  const [token, setToken] = useState(null);
  const [, setFavouritesList] = useAtom(favouritesAtom);

  useEffect(() => {
    setToken(readToken());
  }, [asPath]);

  function logout() {
    removeToken();
    setFavouritesList(undefined);
    setToken(null);
    router.push("/login");
  }

  return (
    <>
      <Navbar expand="lg" className="fixed-top navbar-dark bg-dark">
        <Container>
          <Navbar.Brand className="text-white" as={Link} href="/">
            Juan Diego Correa Noy
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} href="/about">
                About
              </Nav.Link>
            </Nav>

            {token ? (
              <Nav>
                <NavDropdown title={token.userName} id="user-nav-dropdown">
                  <NavDropdown.Item as={Link} href="/favourites">
                    Favourites
                  </NavDropdown.Item>
                  <NavDropdown.Item as="button" onClick={logout}>
                    Log Out
                  </NavDropdown.Item>
                </NavDropdown>
              </Nav>
            ) : (
              <Nav>
                <Nav.Link as={Link} href="/register">
                  Register
                </Nav.Link>
              </Nav>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <br />
      <br />
    </>
  );
}
