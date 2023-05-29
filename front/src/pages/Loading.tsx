import { Container, Row } from 'reactstrap';
import { useEffect } from 'react';

// import tumberosLogo from "../assets/img/brand/tumberos.png";
import '../assets/css/custom.css';

export default function Loading() {
  useEffect(() => {
    document.body.classList.add('bg-gradient-primary');

    return () => document.body.classList.remove('bg-gradient-primary');
  }, []);

  return (
    <Container className='vh-100'>
      <Row className='justify-content-center align-items-center h-100'>
        <div className='col-8'>
          <img alt="Tumberos" src='/tumberos.png' width='320px'
            className='mx-auto d-block img-fluid bounce-in-out' />
        </div>
      </Row>
    </Container>
  );
}