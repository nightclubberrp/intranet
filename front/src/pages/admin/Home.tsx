import { Container, Col } from "reactstrap";
import { Helmet } from 'react-helmet';
import useFetch from 'use-http';

import Header from "../../components/Headers/Header";
import Table from '../../components/Tables/Table';

export default function Home() {
  const { data } = useFetch('/user', {}, []);

  return (
    <>
      <Helmet title="tumberos.com - panel" />
      <Header />
      {/* Page content */}
      <Container className="mt--6" fluid>
        {/* Alerta de beta */}
        <Col xl="12" className="alert alert-primary alert-dismissible fade show">
          <span className="alert-icon"><i className="fas fa-exclamation-circle"></i></span>
          <span className="alert-text"><strong>¡Hey, {data?.user?.username}!</strong> — Este panel está en <strong>MODO BETA</strong>, cualquier tipo de error, reportarlo en Discord.</span>
        </Col>

        {/*  */}
        <Table className='mb-2'
          icon='fas fa-spinner'
          title='Sanciones pendientes'
          headers={['Tipo', 'Usuario', 'Staff', 'Razón y comentario', 'Info adicional', 'Acciones']}
        />

        <Table icon='fas fa-align-justify'
          title='Últimas 10 sanciones'
          headers={['Tipo', 'Usuario', 'Staff', 'Razón y comentario', 'Info adicional']}
        />
      </Container>
    </>
  );
}