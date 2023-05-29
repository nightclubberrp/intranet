import { UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';
import { useEffect, useState } from 'react';
import useFetch from 'use-http';

import { ModalMembers, ModalApprove, ModalDelete } from '../Modals/MafiasModal';
import { Mafia, noCache } from '../../utils';
import PageableTable from './PageableTable';


const defaultMafia: Mafia = {
  id: 0,
  name: '',
  approved: false,
  members: 0
};

export default function MafiasTable() {
  const { data, get } = useFetch<{ mafias: Mafia[]; }>('/mafias', noCache, []);
  const [mafiaModal, setMafiaModal] = useState<{ mafia?: Mafia; modal?: string; }>({});

  useEffect(() => {
    get();
  }, [mafiaModal]);

  const closeModal = () =>
    setMafiaModal(({ mafia }) => ({
      mafia,
      modal: undefined
    }));

  return (
    <>
      <PageableTable
        title='Mafias'
        headers={['ID', { label: 'Nombre de mafia (miembros)', className: 'col-6' }, 'Estado', '']}
        data={data?.mafias.map((mafia) => ({
          name: mafia.name,
          component: <MafiaRow key={mafia.id} {...mafia} openModal={(modal: string) => setMafiaModal({ mafia, modal })} />
        }))}
      />
      <ModalMembers {...(mafiaModal.mafia || defaultMafia)}
        isOpen={mafiaModal.modal === 'members'}
        closeModal={() => closeModal()} />
      <ModalApprove {...(mafiaModal.mafia || defaultMafia)}
        isOpen={mafiaModal.modal === 'approve'}
        closeModal={() => closeModal()} />
      <ModalDelete {...(mafiaModal.mafia || defaultMafia)}
        isOpen={mafiaModal.modal === 'delete'}
        closeModal={() => closeModal()} />
    </>
  );
}

interface MafiaModalProps extends Mafia {
  openModal(modal: string): void;
}

function MafiaRow(mafia: MafiaModalProps) {
  return (
    <tr>
      <th scope="row">{mafia.id}</th>
      <td className='text-sm'>
        {mafia.name}{' '}
        <span className="badge badge-primary">
          {mafia.members}
        </span>
      </td>
      <td>
        {mafia.approved
          ? <span className="badge badge-success">
            <i className='fas fa-check' />
            Aprobada
          </span>
          : <span className="badge badge-danger">
            <i className='fas fa-times' />
            Sin aprobar
          </span>}
      </td>
      <MafiaDropdown {...mafia} />
    </tr>
  );
}

function MafiaDropdown(mafia: MafiaModalProps) {
  const open = (e: React.MouseEvent<HTMLElement, MouseEvent>, modal: string) => {
    e.preventDefault();
    mafia.openModal(modal);
  };

  return (
    <td className='text-right'>
      <UncontrolledDropdown>
        <DropdownToggle
          className="btn-icon-only text-light"
          role="button"
          size="sm"
          color=""
        >
          <i className="fas fa-ellipsis-v" />
        </DropdownToggle>
        <DropdownMenu className="dropdown-menu-arrow zindex-dropdown" right>
          <DropdownItem onClick={(e) => open(e, 'members')}>
            Administrar miembros
          </DropdownItem>
          <DropdownItem onClick={(e) => open(e, 'approve')}>
            {mafia.approved ? 'Desaprobar' : 'Aprobar'} mafia
          </DropdownItem>
          <DropdownItem
            className='dropdown-danger text-danger'
            onClick={(e) => open(e, 'delete')}
          >
            Eliminar mafia
          </DropdownItem>
        </DropdownMenu>
      </UncontrolledDropdown>
    </td>
  );
}