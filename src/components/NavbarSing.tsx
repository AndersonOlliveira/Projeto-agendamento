import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import "../pages/css/Navbar.css";

interface NavbarIndexProps {
    isLoggedIn: boolean;
    onLogout?: () => void;
}


function NavbarIndex({ isLoggedIn, onLogout }: NavbarIndexProps) {

    return (
        <Navbar expand="lg" className="navbar-barberpro">
            <Container>

                <Navbar.Brand as={Link} to="/">
                    <strong>BarberPro</strong>
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbar-barberpro" />

                <Navbar.Collapse id="navbar-barberpro">
                    <Nav className="ms-auto">

                        {!isLoggedIn ? (
                            <Link
                                to="/admin/login"
                                className="link-admin-barberpro"
                            >
                                <span className="icone-admin">
                                    <i className="bi bi-person-lock"></i>
                                </span>

                                <span>Área Administrativa</span>
                            </Link>
                        ) : (
                            <div className="menu-admin-logado">

                                <Link to="/admin/agendamentos">
                                    Painel Administrativo
                                </Link>

                                <button
                                    type="button"
                                    onClick={onLogout}
                                >
                                    Sair
                                </button>

                            </div>
                        )}

                    </Nav>
                </Navbar.Collapse>

            </Container>
        </Navbar>
    );
}

export default NavbarIndex;
