import { Card, CardBody, CardTitle, Row, Col } from "reactstrap";

interface HeaderCardProps {
  title: string;
  subtitle: string;
  icon: string;
  color: string;
}

export default function HeaderCard({ title, subtitle, icon, color }: HeaderCardProps) {
  return (
    <Col lg="6" xl="3" className='mb-2'>
      <Card className="card-stats mb-4 mb-xl-0 h-100">
        <CardBody>
          <Row className="h-100 align-items-center">
            <div className="col">
              <CardTitle
                tag="h5"
                className="text-uppercase text-muted mb-0"
              >
                {title}
              </CardTitle>
              <span className="h2 font-weight-bold mb-0">{subtitle}</span>
            </div>
            <Col className="col-auto">
              <div className={`icon icon-shape text-white rounded-circle shadow ${color}`}>
                <i className={icon}></i>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
}