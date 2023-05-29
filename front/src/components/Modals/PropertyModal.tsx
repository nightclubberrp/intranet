import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import useFetch from 'use-http';

import { noCache } from '../../utils';

interface ModalProps {
  id: string | number;
  name: string;
  steam: string;
  type: string;
  closeModal(): void;
  isOpen: boolean;
}

export default function PropertyModal({ isOpen, id, name, type, steam, closeModal }: ModalProps) {
  const { loading, delete: del } = useFetch(`/users/${steam}/properties/${type}/${id}`, noCache);

  const deleteProp = async () => {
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
        Estás apunto de eliminar la propiedad (<b>{type}</b>) con identificador <b>{id}</b> (<b>{name}</b>) de <b>{steam}</b>.
      </ModalBody>
      <ModalFooter>
        <Button
          color="danger"
          onClick={() => deleteProp()}
          disabled={loading}
        >
          Eliminar propiedad
        </Button>
        {' '}
        <Button onClick={() => closeModal()}>
          Cancelar
        </Button>
      </ModalFooter>
    </Modal>
  );
}