import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';
import React, { Suspense } from 'react';
import { Provider } from 'use-http';
import ReactDOM from "react-dom";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "./assets/scss/argon-dashboard-react.scss";
import "./assets/plugins/nucleo/css/nucleo.css";

const AdminLayout = React.lazy(() => import("./layouts/Admin"));
import PrivateRoute from './components/PrivateRoute';
import Loading from './pages/Loading';
import Login from "./pages/Login";

ReactDOM.render(
  <React.StrictMode>
    <Provider url='http://localhost:3001' options={{
      cacheLife: 300e3,
      credentials: 'include',
      responseType: 'json',
      interceptors: {
        response: async ({ response }) => {
          if (!response.url.includes('/login') && response.status !== 200 && !['Unauthorized', 'Forbidden', 'Bad request'].includes(response.data?.error))
            toast.error('Error: ' + response.data?.error);
          return response;
        }
      }
    }}>
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/admin/*" element={<PrivateRoute element={<AdminLayout />} />} />
            <Route path="*" element={<PrivateRoute element={<Navigate to='/admin/home' />} />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </Provider>
    <Toaster
      position='bottom-right'
      toastOptions={{
        duration: 3e3
      }} />
  </React.StrictMode>,
  document.getElementById("root")
);