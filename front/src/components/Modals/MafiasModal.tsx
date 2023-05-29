import { Button, Card, Form, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader, Table } from 'reactstrap';
import { useEffect, useRef } from 'react';
import useFetch from 'use-http';

import { Mafia, MafiaMember, MafiaRank, noCache } from '../../utils';

interface ModalProps extends Mafia {
  closeModal(): void;
  isOpen: boolean;
}

export function ModalMembers({ isOpen, name, id, approved, members, closeModal }: ModalProps) {
  const { data, get } = useFetch<{ members: MafiaMember[]; ok: true; }>(`/mafias/${id}/members`, noCache);
  const { delete: delMember, post, loading } = useFetch(`/mafias/${id}/members`, noCache);

  useEffect(() => {
    if (isOpen)
      get();
  }, [isOpen]);

  const steamRef = useRef<HTMLInputElement>(null);
  const rankRef = useRef<HTMLSelectElement>(null);

  const kickMember = async (steam: string) => {
    if (!steam) return;
    const res = await delMember(`/${encodeURIComponent(steam)}`);
    if (res?.ok)
      await get();
  };

  const addMember = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!steamRef.current || !rankRef.current) return;
    const steam = steamRef.current.value;
    if (!steam || data?.members.find((m) => m.steam === steam)) return;
    const res = await post({
      steam,
      rank: rankRef.current.value
    });
    if (res?.ok)
      await get();
    rankRef.current.value = '1';
    steamRef.current.value = '';
  };

  return (
    <Modal isOpen={isOpen} className='modal-lg' centered>
      <ModalHeader>
        Miembros de la mafia <b>{name}</b>
      </ModalHeader>
      <ModalBody>
        <Form className='mb-4 mx-2' onSubmit={(e) => addMember(e)}>
          <Label className='text-sm'>Añadir miembro</Label>
          <div className='d-flex flex-row'>
            <Input type="text" className='mr-3'
              placeholder='Steam Hexadecimal' innerRef={steamRef} />
            <select className='custom-select' style={{ width: 'auto' }} ref={rankRef}>
              <option value='1' selected>Miembro</option>
              <option value='2'>Jefe</option>
            </select>
            <Button color='primary' className='ml-3' disabled={loading}>
              Añadir
            </Button>
          </div>
        </Form>

        <Card>
          <Table className='align-items-center table-hover table-borderless' responsive>
            <thead className="thead-light">
              <tr>
                <th scope="col" className='text-uppercase'>ID</th>
                <th scope="col" className='text-uppercase'>Nombre</th>
                <th scope="col" className='text-uppercase'>Steam</th>
                <th scope="col" className='text-uppercase'>Rol</th>
                <th scope='col' />
              </tr>
            </thead>
            <tbody>
              {data?.members.map((user, i) =>
                <MemberRow key={i} user={user} kick={() => kickMember(user.steam)}
                  mafia={{ id, name, approved, members }} disabled={loading} />)}
            </tbody>
          </Table>
        </Card>
      </ModalBody>
      <ModalFooter>
        <Button onClick={() => closeModal()}>
          Cerrar
        </Button>
      </ModalFooter>
    </Modal>
  );
}

interface MemberRowProps {
  user: MafiaMember;
  disabled: boolean;
  mafia: Mafia;
  kick(): void;
}

function MemberRow({ user: { id, steam, rank, name }, kick, disabled }: MemberRowProps) {
  const del = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    kick();
  };

  return (
    <tr>
      <th scope="row">{id}</th>
      <td>{name}</td>
      <td>{steam}</td>
      <td>{MafiaRank[rank].toString()}</td>
      <td className='text-right'>
        <a href={disabled ? undefined : '#'} onClick={(e) => del(e)}>
          <i className="fas fa-times-circle" />
        </a>
      </td>
    </tr>
  );
}

export function ModalApprove({ isOpen, id, name, approved, members, closeModal }: ModalProps) {
  const { patch, loading } = useFetch(`/mafias/${id}`, noCache);

  const approveMafia = async () => {
    const res = await patch({
      approved: !approved
    });
    if (res?.ok)
      closeModal();
  };

  return (
    <Modal isOpen={isOpen} centered>
      <ModalHeader>
        {approved ? 'Desaprobar' : 'Aprobar'} mafia
      </ModalHeader>
      <ModalBody>
        Estás a punto de {approved ? 'desaprobar' : 'aprobar'} la mafia <b>{name}</b> que tiene <b>{members}</b> miembros y actualmente está <b>{approved ? 'aprobada' : 'sin aprobar'}</b>.
      </ModalBody>
      <ModalFooter>
        <Button
          color={approved ? 'warning' : 'success'}
          onClick={() => approveMafia()}
          disabled={loading}
        >
          {approved ? 'Desaprobar' : 'Aprobar'} mafia
        </Button>
        {' '}
        <Button onClick={() => closeModal()}>
          Cancelar
        </Button>
      </ModalFooter>
    </Modal>
  );
}

export function ModalDelete({ isOpen, id, name, approved, members, closeModal }: ModalProps) {
  const { loading, delete: del } = useFetch(`/mafias/${id}`, noCache);

  const deleteMafia = async () => {
    const res = await del();
    if (res?.ok)
      closeModal();
  };

  return (
    <Modal isOpen={isOpen} centered>
      <ModalHeader>
        Confirmación de eliminación
      </ModalHeader>
      <ModalBody>
        Estás apunto de eliminar la mafia <b>{name}</b> que está <b>{approved ? 'aprobada' : 'sin aprobar'}</b> y tiene <b>{members}</b> miembros dentro.
      </ModalBody>
      <ModalFooter>
        <Button
          color="danger"
          onClick={() => deleteMafia()}
          disabled={loading}
        >
          Eliminar mafia
        </Button>
        {' '}
        <Button onClick={() => closeModal()}>
          Cancelar
        </Button>
      </ModalFooter>
    </Modal>
  );
}