import { useEffect, useMemo, useState } from 'react';
import { Row } from 'reactstrap';

import UserInput from '../UserInput';

export default function UserInfo({ data }: { data: any; }) {
  const [user, setUser] = useState<Record<string, any>>({});

  useEffect(() => {
    setUser(data?.user ?? {});
  }, [data]);

  const wallets = useMemo(() => {
    if (!data) return {};
    try {
      return JSON.parse(user.accounts);
    } catch {
      return {};
    }
  }, [user]);

  return (
    <>
      <h6 className="heading-small text-black mb-4">INFORMACIÓN OOC</h6>
      <div className="pl-lg-4">
        <Row>
          <UserInput
            color='info'
            title='Nombre'
            value={user.name}
            icon='fas fa-user'
            setValue={() => void 0}
            disabled
          />
          <UserInput
            color='info'
            title='Steam'
            value={user.identifier}
            icon='fab fa-steam'
            setValue={() => void 0}
            disabled
          />
        </Row>
        <Row>
          <UserInput
            color='info'
            title='Licencia'
            value={user.license}
            icon='fas fa-id-badge'
            setValue={() => void 0}
            disabled
          />
          <UserInput
            color='info'
            title='Discord'
            value={user.discordId}
            icon='fab fa-discord'
            setValue={() => void 0}
            disabled
          />
        </Row>
      </div>
      <hr className='my-4' />
      <h6 className="heading-small text-black mb-4">INFORMACIÓN IC</h6>
      <div className="pl-lg-4">
        <Row>
          <UserInput
            color='danger'
            title='Nombre'
            value={user.firstname}
            icon='fas fa-user'
            setValue={() => void 0}
            disabled
          />
          <UserInput
            color='danger'
            title='Apellido'
            value={user.lastname}
            icon='fas fa-user'
            setValue={() => void 0}
            disabled
          />
        </Row>
        <Row>
          <UserInput
            color='danger'
            title='Número de teléfono'
            value={user.phone_number}
            icon='fas fa-mobile'
            setValue={() => void 0}
            disabled
          />
          <UserInput
            color='danger'
            title='Fecha de nacimiento'
            value={user.dateofbirth}
            icon='fas fa-clipboard'
            setValue={() => void 0}
            disabled
          />
        </Row>
        <Row>
          <UserInput
            color='danger'
            title='Altura'
            value={user.height}
            icon='fas fa-text-height'
            setValue={() => void 0}
            disabled
          />
          <UserInput
            color='danger'
            title='Género'
            value={user.sex}
            icon='fas fa-genderless'
            setValue={() => void 0}
            disabled
          />
        </Row>
        <Row>
          <UserInput
            color='danger'
            title='Trabajo'
            value={user.job}
            icon='fas fa-briefcase'
            setValue={() => void 0}
            disabled
          />
          <UserInput
            color='danger'
            title='Nivel de Trabajo'
            value={user.job_grade}
            icon='fas fa-briefcase'
            setValue={() => void 0}
            disabled
          />
        </Row>
      </div>
      <hr className='my-4' />
      <h6 className="heading-small text-black mb-4">ECONOMÍA</h6>
      <div className="pl-lg-4">
        <Row>
          <UserInput
            color='success'
            type='number'
            title='Dinero en mano'
            value={wallets.money}
            icon='fas fa-wallet'
            setValue={() => void 0}
            disabled
          />
          <UserInput
            color='success'
            type='number'
            title='Dinero en banco'
            value={wallets.bank}
            icon='fas fa-piggy-bank'
            setValue={() => void 0}
            disabled
          />
        </Row>
        <Row>
          <UserInput
            color='success'
            type='number'
            title='Dinero en negro'
            value={wallets.black_money}
            icon='fas fa-search-dollar'
            setValue={() => void 0}
            disabled
          />
          <UserInput
            color='success'
            type='number'
            title='Tumbcoins'
            value={wallets.tumbcoins}
            icon='fab fa-bitcoin'
            setValue={() => void 0}
            disabled
          />
        </Row>
      </div>
    </>
  );
}