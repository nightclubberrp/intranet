import { Link, useNavigate } from "react-router-dom";
import { Helmet } from 'react-helmet';
import { useState } from 'react';
import useFetch from 'use-http';

import {
  UncontrolledDropdown,
  DropdownToggle,
  Form,
  FormGroup,
  InputGroupAddon,
  InputGroupText,
  Input,
  InputGroup,
  Navbar,
  Nav,
  Container,
  Media,
} from "reactstrap";

import UserDropdown from './UserDropdown';

export default function AdminNavbar() {
  const [title, setTitle] = useState(String(document.title));
  const { data } = useFetch('/user', {}, []);
  const [steam, setSteam] = useState('');
  const navigate = useNavigate();

  const search = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!steam) return;
    setSteam('');
    navigate('/admin/users/' + steam);
  };

  return (
    <>
      <Helmet onChangeClientState={(p) => setTitle(p.title)} />
      <Navbar className="navbar-top navbar-dark" expand="md" id="navbar-main">
        {/* Route */}
        <Container fluid>
          <Link
            className="h4 mb-0 text-white text-uppercase d-none d-lg-inline-block"
            to="/"
          >
            {title}
          </Link>

          {/* Search bar */}
          <Form className="navbar-search navbar-search-dark form-inline mr-3 d-none d-md-flex ml-lg-auto" onSubmit={search}>
            <FormGroup className="mb-0">
              <InputGroup className="input-group-alternative">
                <InputGroupAddon addonType="prepend">
                  <InputGroupText>
                    <i className="fas fa-search" />
                  </InputGroupText>
                </InputGroupAddon>
                <Input placeholder="Buscar por Steam Hex" type="text" value={steam} onChange={(e) => setSteam(e.target.value)} />
              </InputGroup>
            </FormGroup>
          </Form>

          {/* User */}
          <Nav className="align-items-center d-none d-md-flex" navbar>
            <UncontrolledDropdown nav>
              <DropdownToggle className="pr-0" nav>
                <Media className="align-items-center">
                  <span className="avatar avatar-sm rounded-circle">
                    {data?.user?.avatar && <img alt={data?.user?.username} src={data?.user?.avatar} />}
                  </span>
                  <Media className="ml-2 d-none d-lg-block">
                    <span className="mb-0 text-sm font-weight-bold">
                      {data?.user?.username}
                    </span>
                  </Media>
                </Media>
              </DropdownToggle>
              {/* Dropdown */}
              <UserDropdown />
            </UncontrolledDropdown>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}