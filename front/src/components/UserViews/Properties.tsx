import { Button } from 'reactstrap';
import { useState } from 'react';

import PropertyModal from '../../components/Modals/PropertyModal';
import Table from '../../components/Tables/Table';

const defaultModal = {
  id: 0,
  name: '',
  type: '',
  steam: ''
};

export default function UserProperties({ data, steam }: { data: any; steam: string; }) {
  const [propModal, setPropModal] = useState<any>(null);

  return (
    <>
      <h3 className="pl-lg-4 mb-4"><i className="fas fa-car" /> VEHÍCULOS EN POSESIÓN</h3>
      <Table
        headers={['Nombre', 'Patente', 'Garaje', 'Acciones']}
        data={data?.vehicles.map((v: any) =>
          <VehicleRow data={v} openModal={(p) => setPropModal({
            id: p.plate,
            name: p.garage_name,
            type: 'vehicle',
            steam
          })} />)}
      />
      <hr className="my-4" />
      <h3 className="pl-lg-4 mb-4"><i className="fas fa-home" /> PROPIEDADES EN POSESIÓN</h3>
      <Table
        headers={['ID', 'Nombre', 'Precio', 'Estado', 'Acciones']}
        data={data?.houses.map((p: any) =>
          <HouseRow data={p} openModal={(p) => setPropModal({
            id: p.id,
            name: p.name,
            type: 'house',
            steam
          })} />)} />

      <PropertyModal {...(propModal || defaultModal)}
        isOpen={Boolean(propModal)}
        closeModal={() => setPropModal(null)} />
    </>
  );
}

interface RowProps {
  data: any;
  openModal(p: any): void;
}

function VehicleRow({ data, openModal }: RowProps) {
  return (
    <tr>
      <td>{data.vehiclename.replace(/^[a-z]/gi, (c: any) => c.toUpperCase())}</td>
      <td>
        {data.plate}
      </td>
      <td>
        {data.garage_name}{' '}
        {data.stored
          ? <span className="ml-2 badge badge-success">
            <i className='fas fa-check' />
            En el garaje
          </span>
          : <span className="ml-2 badge badge-danger">
            <i className='fas fa-times' />
            Fuera del garaje
          </span>}
      </td>
      <td>
        <Button color='danger' className='px-2 py-1' onClick={() => openModal(data)}>
          <i className='fas fa-trash fa-sm' />
        </Button>
      </td>
    </tr>
  );
}

function HouseRow({ data, openModal }: RowProps) {
  return (
    <tr>
      <td>{data.id}</td>
      <td>{data.name}</td>
      <td>{data.price.toLocaleString()}</td>
      <td>
        {data.rented
          ? <span className="badge badge-warning">
            <i className='fas fa-history' />
            Rentado
          </span>
          : <span className="badge badge-success">
            <i className='fas fa-check' />
            En posesión
          </span>}
      </td>
      <td>
        <Button color='danger' className='px-2 py-1' onClick={() => openModal(data)}>
          <i className='fas fa-trash fa-sm' />
        </Button>
      </td>
    </tr>
  );
}