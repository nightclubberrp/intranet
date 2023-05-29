import { Card, CardBody, CardHeader, Container, Nav, NavItem, NavLink } from 'reactstrap';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import useFetch, { IncomingOptions } from 'use-http';
import { useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';

import UserProperties from '../../components/UserViews/Properties';
import UserSanctions from '../../components/UserViews/Sanctions';
import UserActions from '../../components/UserViews/Actions';
import UserInfo from '../../components/UserViews/Info';

const cache: IncomingOptions = {
  cacheLife: 120e3
};

export default function User() {
  const { steam } = useParams();
  const { get: fetchUser, loading, data } = useFetch('/users/' + steam?.trim(), cache);
  const { get: fetchProperties, loading: loadingVehicles, data: properties } = useFetch('/users/' + steam?.trim() + '/properties', cache);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (data && (!data.ok || !data.user))
      navigate('/admin/home');
  }, [data]);

  const tab = useMemo(() => {
    switch (location.hash) {
      case '#bienes':
        fetchProperties();
        return 1;
      case '#historial':
        return 2;
      case '#acciones':
        return 3;
      case '':
      case '#':
      default:
        fetchUser();
        return 0;
    }
  }, [location]);

  const SelectedTab = [
    <UserInfo data={data} />,
    <UserProperties data={properties} steam={steam?.trim() || ''} />,
    <UserSanctions />,
    <UserActions steam={steam?.trim() || ''} />
  ][tab] ?? <UserInfo data={data} />;

  if ((loading || loadingVehicles) || (data && (!data.ok || !data.user)))
    return (
      <>
        <Helmet title={`tumberos.com - info usuario`} />
        <div className="header bg-primary pb-8 pt-5 pt-md-8">
          <Container fluid>
            <div className="header-body" />
          </Container>
        </div>
        <Container className='mt--6' fluid>
          <Card className="shadow">
            <CardBody className='text-center justify-content-center align-items-center flex-column'>
              <img src={require('../../assets/img/brand/tumberos.png').default} alt="tumberos.com" height={200} width={200} />
              <div className='w-100 d-flex justify-content-center'>
                <div className="tmb-loading col-3 col-sm-4 bg-light"><div className='bg-primary' /></div>
              </div>
            </CardBody>
          </Card>
        </Container>
      </>
    );

  return (
    <>
      <Helmet title={`tumberos.com - ${data?.user.name || 'info usuario'}`} />
      <div className="header bg-primary pb-8 pt-5 pt-md-8">
        <Container fluid>
          <div className="header-body" />
        </Container>
      </div>
      <Container className="mt--6" fluid>
        <Card className="shadow">
          <CardHeader className='p-0'>
            <Nav pills fill className='mr-4 mb-4 justify-content-center'>
              <NavItem className='mt-4 ml-4'>
                <NavLink tag={Link} to='#' active={!location.hash || location.hash === '#'}>
                  <i className='ni ni-cloud-upload-96 mr-2' />
                  Información
                </NavLink>
              </NavItem>
              <NavItem className='mt-4 ml-4'>
                <NavLink tag={Link} to='#bienes' active={location.hash === '#bienes'}>
                  <i className='ni ni-bell-55 mr-2' />
                  Bienes
                </NavLink>
              </NavItem>
              <NavItem className='mt-4 ml-4'>
                <NavLink tag={Link} to='#historial' active={location.hash === '#historial'}>
                  <i className='ni ni-calendar-grid-58 mr-2' />
                  Historial
                </NavLink>
              </NavItem>
              <NavItem className='mt-4 ml-4'>
                <NavLink tag={Link} to='#acciones' active={location.hash === '#acciones'}>
                  <i className='ni ni-calendar-grid-58 mr-2' />
                  Acciones
                </NavLink>
              </NavItem>
            </Nav>
          </CardHeader>
          <CardBody>
            {SelectedTab}
          </CardBody>
        </Card>
      </Container>
    </>
  );
}