import { Helmet } from 'react-helmet';
import { Container } from 'reactstrap';

import MafiasHeader from '../../../components/Headers/MafiasHeader';
import MafiasTable from '../../../components/Tables/MafiasTable';

export default function Mafias() {
  return (
    <>
      <Helmet title="tumberos.com - mafias" />
      <MafiasHeader />

      <Container className="mt--7" fluid>
        <MafiasTable />
      </Container>
    </>
  );
}