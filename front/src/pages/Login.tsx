import { FormEvent, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useFetch } from 'use-http';

import { noCache } from '../utils';

export default function Login() {
  const navigate = useNavigate();

  const [error, setError] = useState<boolean | string>(false);
  const { post, loading } = useFetch('/login', noCache);
  const username = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (error)
      username.current?.focus();
  }, [error]);

  const login = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!username.current?.value || !password.current?.value)
      return setError('Los datos son incorrectos.');
    const res = await post({
      username: username.current.value,
      password: password.current.value
    });
    if (res?.ok)
      return navigate('/admin/home');
    setError(res?.error || 'Ocurrió un error interno.');
  };

  return (
    <div className="main-content">
      <Helmet title="tumberos.com - iniciar sesión" />
      <div className="header bg-dark py-7 py-lg-8 pt-lg-9">
        <div className="container">
          <div className="header-body text-center mb-7">
            <div className="row justify-content-center">
              <div className="col-xl-5 col-lg-6 col-md-8 px-5">
                <h1 className="text-white">¡Bienvenido!</h1>
                <p className="text-lead text-white">Tendrás 1 minuto para ingresar tus credenciales o serás tomado como actividad sospechosa.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="separator separator-bottom separator-skew zindex-100">
          <svg x="0" y="0" viewBox="0 0 2560 100" preserveAspectRatio="none" version="1.1" xmlns="http://www.w3.org/2000/svg">
            <polygon className="fill-secondary" points="2560 0 2560 100 0 100"></polygon>
          </svg>
        </div>
      </div>
      <div className="container mt--8 pb-5">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            {error && <Error message={error} onClose={() => setError(false)} />}

            <div className="card bg-secondary border-0 mb-0">
              <div className="card-body px-lg-5 py-lg-5">
                <div className="text-center text-muted mb-4">

                  <h3 className="heading-title mb-0 text-dark"><i className="fas fa-sign-in-alt"></i> <strong> INICIA SESIÓN CON TUS CREDENCIALES</strong></h3>
                  <small>Panel @ tumberos.com</small>
                </div>
                <form role="form" method="POST" onSubmit={login} autoComplete="off">
                  <div className="form-group mb-3">
                    <div className="input-group input-group-merge input-group-alternative">
                      <div className="input-group-prepend">
                        <span className="input-group-text"><i className="fas fa-user"></i></span>
                      </div>
                      <input ref={username} name="username-panel" className="form-control" placeholder="Cuenta de staff" type="text" required autoFocus />
                    </div>
                  </div>
                  <div className="form-group">
                    <div className="input-group input-group-merge input-group-alternative">
                      <div className="input-group-prepend">
                        <span className="input-group-text"><i className="ni ni-lock-circle-open"></i></span>
                      </div>
                      <input ref={password} name="password" className="form-control" placeholder="Contraseña" type="password" required />
                    </div>
                  </div>
                  <div className="text-center">
                    <button type="submit" className="btn btn-dark my-3 btn-block" disabled={loading}>ACCEDER</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Error({ message, onClose }: { message: string | boolean, onClose(): void; }) {
  return (
    <div className="alert alert-danger alert-dismissible fade show">
      <span className="alert-icon"><i className="fas fa-exclamation-triangle"></i></span>
      <span className="alert-text">{message}</span>
      <button type="button" className="close" onClick={() => onClose()}>
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}