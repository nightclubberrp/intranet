import { Table as BTable, Card, CardHeader, Row, Col } from 'reactstrap';
import clsx from 'clsx';

export interface TableProps {
  className?: string;
  icon?: string;
  title?: string;
  headers: (string | { label: string; className: string; })[];
  shadow?: boolean;
  data?: JSX.Element[];

  borderless?: boolean;
  rowsPerPage?: number;
  children?: unknown;
  header?: JSX.Element;
}

export default function Table({
  icon,
  title,
  children,
  header,
  shadow = true,
  borderless = false,
  className,
  headers,
  data = []
}: TableProps) {
  const table = (
    <div className={clsx("table-responsive", !borderless && "table-bordered")}>
      <BTable className='align-items-center table-flush'>
        <thead className="thead-light">
          <tr>
            {headers.map((header, i) => (
              typeof header === 'object'
                ? <th key={i} scope="col" className={clsx('text-uppercase', header.className)}>{header.label}</th>
                : <th key={i} scope="col" className='text-uppercase'>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="list">
          {(!data || (Array.isArray(data) && data.length < 1)) ? (
            <tr>
              <td colSpan={headers.length}>
                <p className='mb-0 text-center'>No hay información para mostrar actualmente.</p>
              </td>
            </tr>
          ) : data}
        </tbody>
      </BTable>
    </div>
  );

  if (!icon && !title)
    return table;

  return (<Card className={clsx(shadow && 'shadow', className)}>
    <CardHeader className='border-0'>
      <Row className='align-items-center justify-content-end'>
        <Col>
          <h3 className="mb-2 mb-md-0">
            {icon && <i className={icon} />}{' '}
            {title}
          </h3>
        </Col>
        {header}
      </Row>
    </CardHeader>
    {table}
    {children}
  </Card>);
}