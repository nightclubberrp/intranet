import { useState } from "react";
import { NavLink as NavLinkRRD, Link, useLocation, useNavigate } from "react-router-dom";

import {
  Collapse,
  UncontrolledDropdown,
  DropdownToggle,
  Form,
  Input,
  InputGroupAddon,
  InputGroupText,
  InputGroup,
  Media,
  NavbarBrand,
  Navbar,
  NavItem,
  NavLink,
  Nav,
  Container,
  Row,
  Col,
} from "reactstrap";
import useFetch from 'use-http';

// import tumberosLogo from "../../assets/img/brand/tumberos.png";
import UserDropdown from '../Navbars/UserDropdown';
import NavItemExpand from './NavItemExpand';

export default function Sidebar() {
  const [collapseOpen, setCollapseOpen] = useState(false);
  const { data } = useFetch('/user', {}, []);
  const [steam, setSteam] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const search = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!steam) return;
    setSteam('');
    navigate('/admin/users/' + steam);
  };

  const toggleCollapse = () =>
    setCollapseOpen((open) => !open);

  const closeCollapse = () =>
    setCollapseOpen(false);

  return (
    <Navbar
      className="navbar-vertical fixed-left navbar-light bg-white"
      expand="md"
      id="sidenav-main"
    >
      {/* Mobile */}
      <Container fluid>
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleCollapse}
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Logo */}
        <NavbarBrand className="pt-0" to="/admin/home" tag={Link}>
          <img
            alt="Tumberos"
            className="navbar-brand-img"
            style={{ maxHeight: '5rem' }}
            src='/tumberos.png'
          />
        </NavbarBrand>

        {/* User */}
        <Nav className="align-items-center d-md-none">
          <UncontrolledDropdown nav>
            <DropdownToggle nav>
              <Media className="align-items-center">
                <span className="avatar avatar-sm rounded-circle">
                  {data?.user?.avatar && <img alt={data?.user?.username} src={data?.user?.avatar} />}
                </span>
              </Media>
            </DropdownToggle>
            {/* Dropdown */}
            <UserDropdown />
          </UncontrolledDropdown>
        </Nav>

        {/* Collapse */}
        <Collapse navbar isOpen={collapseOpen}>
          {/* Collapse header */}
          <div className="navbar-collapse-header d-md-none">
            <Row>
              <Col className="collapse-brand" xs="6">
                <Link to="/admin/home">
                  <img alt="Tumberos" src='/tumberos.png' />
                </Link>
              </Col>
              <Col className="collapse-close" xs="6">
                <button
                  className="navbar-toggler"
                  type="button"
                  onClick={toggleCollapse}
                >
                  <span />
                  <span />
                </button>
              </Col>
            </Row>
          </div>

          {/* Search bar */}
          <Form className="mt-4 mb-3 d-md-none" onSubmit={search}>
            <InputGroup className="input-group-rounded input-group-merge">
              <Input
                aria-label="Buscar por Steam Hex"
                className="form-control-rounded form-control-prepended"
                placeholder="Buscar por Steam Hex"
                onChange={(e) => setSteam(e.target.value)}
                value={steam}
                type="search"
              />
              <InputGroupAddon addonType="prepend">
                <InputGroupText>
                  <span className="fa fa-search" />
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Form>

          {/* Navigation Links */}
          <Nav navbar>
            <NavItem>
              <NavLink
                to="/admin/home"
                tag={NavLinkRRD}
                onClick={closeCollapse}
                active={location.pathname.startsWith("/admin/home")}
              >
                <i className="ni ni-world text-primary" />
                <span className="nav-link-text">Inicio</span>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavItemExpand
                active={location.pathname.startsWith("/admin/hub")}
                icon="ni ni-ungroup text-red"
                onClick={closeCollapse}
                title="Hub"
                items={[/* {
                  icon: "fas fa-search",
                  link: "/admin/hub/search",
                  name: "Buscador"
                }, {
                  icon: "fas fa-users",
                  link: "/admin/hub/users",
                  name: "Lista de usuarios"
                }, {
                  icon: "fas fa-ban",
                  link: "/admin/hub/bans",
                  name: "Lista de baneos"
                }, */ {
                    icon: "fas fa-user-ninja",
                    link: "/admin/hub/mafias",
                    name: "Lista de mafias"
                  }, /* {
                  icon: "fas fa-user-shield",
                  link: "/admin/hub/factions",
                  name: "Lista de facciones"
                }, {
                  icon: "ni ni-tv-2",
                  link: "/admin/hub/server/1",
                  name: "Servidor #1"
                }, {
                  icon: "fas fa-info",
                  link: "/admin/hub/info",
                  name: "Información"
                } */]} />
            </NavItem>
            {/* <NavItem>
              <NavItemExpand
                active={location.pathname.startsWith("/admin/docs")}
                icon="ni ni-single-copy-04 text-red"
                onClick={closeCollapse}
                title="Documentos"
                items={[{
                  link: "/admin/docs/elements",
                  name: "Elements"
                }, {
                  link: "/admin/docs/components",
                  name: "Components"
                }, {
                  link: "/admin/docs/validation",
                  name: "Validation"
                }]} />
            </NavItem>
            <NavItem>
              <NavItemExpand
                active={location.pathname.startsWith("/admin/config")}
                icon="ni ni-settings text-red"
                onClick={closeCollapse}
                title="Configuración"
                items={[{
                  link: "/admin/config/accounts",
                  name: "Administrar cuentas"
                }, {
                  link: "/admin/config/audit-log",
                  name: "Registro de auditoría"
                }]} />
            </NavItem> */}
          </Nav>
        </Collapse>
      </Container>
    </Navbar>
  );
}