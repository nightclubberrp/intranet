import { CardFooter, Col, Input, Pagination, PaginationItem, PaginationLink } from 'reactstrap';
import { useSearchParams } from 'react-router-dom';
import Table, { TableProps } from './Table';
import { useMemo } from 'react';

type PageableTableProps = Omit<TableProps, 'data'> & {
  data?: ({ name: string; component: JSX.Element; })[];
};

export default function PageableTable({
  data = [],
  rowsPerPage = 10,
  ...props
}: PageableTableProps) {
  const [params, setParams] = useSearchParams();

  const search = useMemo(() => params.get('search') ?? '', [params]);
  const rows = useMemo(() => {
    let rows = data || [];
    if (search)
      rows = rows.filter(({ name }) => name.toLowerCase().includes(search.toLowerCase()));
    return rows.map((r) => r.component);
  }, [search, data]);
  const pages = useMemo(() => Math.ceil((rows.length || 1) / rowsPerPage), [rows, rowsPerPage]);
  const page = useMemo(() => {
    const page = parseInt(params.get('page') ?? '1');
    if (page >= pages)
      return pages;
    if (page < 0)
      return 1;
    return isNaN(page) ? 1 : page;
  }, [params, pages]);

  const setValue = (key: 'search' | 'page', value: number | string) => {
    params.set(key, value.toString());
    setParams(params);
  };

  return (<Table {...props} data={rows.slice((page - 1) * 10, page * 10)} header={(
    <Col md='6' sm='7' xl='4'>
      <Input type='text'
        defaultValue={search}
        placeholder='Buscar por nombre'
        onChange={(e) => setValue('search', e.target.value)} />
    </Col>
  )}>
    {rowsPerPage && data.length > rowsPerPage && (<CardFooter className="py-4">
      <nav aria-label="Páginas de mafias">
        <Pagination
          className="pagination justify-content-end mb-0"
          listClassName="justify-content-end mb-0"
        >
          <PaginationItem className={page <= 1 ? "disabled" : ''} disabled={page <= 1}>
            <PaginationLink
              onClick={(e) => (e.preventDefault(), setValue('page', page - 1))}
              tabIndex={-1}
            >
              <i className="fas fa-angle-left" />
              <span className="sr-only">Atrás</span>
            </PaginationLink>
          </PaginationItem>
          {Array.from({ length: pages }).map((_, i) => (
            <PaginationItem className={page === i + 1 ? 'active' : ''} key={i}>
              <PaginationLink
                onClick={(e) => (e.preventDefault(), setValue('page', i + 1))}
              >
                {i + 1} {page === i + 1 && <span className="sr-only">(actual)</span>}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem className={page >= pages ? "disabled" : ''} disabled={page >= pages}>
            <PaginationLink
              onClick={(e) => (e.preventDefault(), setValue('page', page + 1))}
              tabIndex={-1}
            >
              <i className="fas fa-angle-right" />
              <span className="sr-only">Siguiente</span>
            </PaginationLink>
          </PaginationItem>
        </Pagination>
      </nav>
    </CardFooter>)}
  </Table>);
}