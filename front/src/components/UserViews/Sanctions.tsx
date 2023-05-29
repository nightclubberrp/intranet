import Table from '../../components/Tables/Table';

export default function UserSanctions() {
  return (
    <>
      <h3 className="pl-lg-4 mb-4"><i className="fas fa-gavel" /> HISTORIAL DE SANCIONES</h3>
      <Table headers={['Tipo', 'Usuario', 'Staff', 'Razón y comentario', 'Info adicional', 'Acciones']} />
    </>
  );
}