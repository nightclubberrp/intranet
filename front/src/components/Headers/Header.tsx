import { Container, Row } from "reactstrap";
import useFetch from 'use-http';

import HeaderCard from './HeaderCard';

const defaultStats = {
  users: 0,
  vips: 0,
  staffs: 0
};

export default function Header() {
  const { data = defaultStats } = useFetch('/stats', {}, []);

  return (
    <div className="header bg-primary pb-8 pt-5 pt-md-8">
      <Container fluid>
        <div className="header-body">
          <Row>
            <HeaderCard
              title='Usuarios registrados'
              color='bg-gradient-info'
              icon='ni ni-active-40'
              subtitle={data.users}
            />
            <HeaderCard
              title='Usuarios VIP'
              color='bg-gradient-green'
              icon='ni ni-money-coins'
              subtitle={data.vips}
            />
            <HeaderCard
              title='Staff conectado'
              color='bg-gradient-orange'
              icon='ni ni-chart-pie-35'
              subtitle={data.staffs}
            />
            <HeaderCard
              title='Estado actual'
              color='bg-gradient-info'
              icon='ni ni-chart-bar-32'
              subtitle='En línea'
            />
          </Row>
        </div>
      </Container>
    </div>
  );
}