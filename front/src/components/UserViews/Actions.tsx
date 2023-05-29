import { Button, Form, FormGroup } from 'reactstrap';
import React, { useState } from 'react';
import { noCache } from '../../utils';
import toast from 'react-hot-toast';
import useFetch from 'use-http';

export default function UserActions({ steam }: { steam: string; }) {
  const { post, loading } = useFetch('/users/' + steam + '/actions', noCache);
  const [confirm, setConfirm] = useState(false);
  const [reason, setReason] = useState('');
  const [type, setType] = useState('note');

  const showConfirm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setConfirm(true);
  };

  const send = async () => {
    reset();
    const res = await post({ type, reason });
    if (res?.ok)
      toast.success('Acción realizada con éxito');
  };

  const reset = () => {
    setConfirm(false);
    setType('note');
    setReason('');
  };

  return (
    <div className="px-lg-4">
      <h3 className="mb-4"><i className="fas fa-user-slash" /> ACCIONES ADMINISTRATIVAS</h3>
      <Form onSubmit={showConfirm}>
        <FormGroup>
          <label htmlFor='type'>Tipo</label>
          <select
            className="form-control"
            id="type" value={type}
            onChange={(e) => setType(e.target.value)}
            disabled={confirm}>
            <option disabled>Selecciona un tipo</option>
            <option value="note">Nota</option>
            <option value="kick">Expulsar</option>
            <option value="tempWarn">Sancionar temporalmente</option>
            <option value="warn">Sancionar permanentemente</option>
            <option value="blacklist">Agregar a la blacklist</option>
            <option value="unban">Desbanear</option>
            <option value="wipe">Wipe</option>
          </select>
        </FormGroup>
        <FormGroup>
          <label htmlFor='reason'>Razón</label>
          <textarea
            style={{ height: '15vh', resize: 'none' }}
            onChange={(e) => setReason(e.target.value)}
            className='form-control'
            placeholder='Razón'
            name="reason"
            id="reason"
            value={reason}
            disabled={confirm} />
        </FormGroup>
        {confirm
          ? <div className="alert alert-warning" role="alert">
            <p>¿Estás seguro de que quieres realizar esta acción?</p>
            <Button color='danger' onClick={send}>Confirmar</Button>
            <Button color='secondary' onClick={reset}>Cancelar</Button>
          </div>
          : <Button
            color={type === 'wipe' ? 'danger' : 'primary'}
            style={confirm ? { pointerEvents: 'none' } : {}}
            disabled={loading || confirm}>Enviar</Button>}
      </Form>
    </div>
  );
}