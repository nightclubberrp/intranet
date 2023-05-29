import { DropdownItem, DropdownMenu } from 'reactstrap';
import { Link, useNavigate } from 'react-router-dom';
import useFetch, { CachePolicies } from 'use-http';

import { noCache } from '../../utils';

export default function UserDropdown() {
  const { data } = useFetch('/user', {}, []);
  const { get } = useFetch('/logout', noCache);
  const navigate = useNavigate();

  const logout = async (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
    e.preventDefault();

    const res = await get();
    if (res?.ok)
      return navigate('/login');
  };

  return (
    <>
      <DropdownMenu className="dropdown-menu-arrow" right>
        <DropdownItem className="noti-title" header tag="div">
          <h6 className="text-overflow m-0"><i className="fas fa-heart"></i> Gracias a ti, todo esto es posible</h6>
        </DropdownItem>
        <DropdownItem to={`/admin/users/${data?.user.steam}`} tag={Link}>
          <i className="ni ni-single-02" />
          <span>Mi perfil</span>
        </DropdownItem>
        <DropdownItem to="/admin/user-profile" tag={Link}>
          <i className="ni ni-settings-gear-65" />
          <span>Configuración</span>
        </DropdownItem>
        <DropdownItem to="/admin/user-profile" tag={Link}>
          <i className="ni ni-calendar-grid-58" />
          <span>Actividad</span>
        </DropdownItem>
        <DropdownItem divider />
        <DropdownItem onClick={(e) => logout(e)}>
          <i className="ni ni-user-run" />
          <span>Cerrar sesión</span>
        </DropdownItem>
      </DropdownMenu>
    </>
  );
}