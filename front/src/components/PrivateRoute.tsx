import { Navigate } from 'react-router-dom';
import { noCache } from '../utils';
import useFetch from 'use-http';

interface PrivateRouteProps {
    children?: JSX.Element;
    element?: JSX.Element;
    redirect?: string;
    cache?: boolean;
    level?: number;
}

export default function PrivateRoute({ children, element, redirect, cache, level }: PrivateRouteProps) {
    const { loading, response, data } = useFetch('/user', cache ? {} : noCache, []);

    if (loading)
        return <div />;

    if (response.status !== 200 || !data?.user || !data?.ok || (level ? data.user.level < level : false))
        return <Navigate to={redirect ?? "/login"} />;

    return element ?? children ?? <div />;
}