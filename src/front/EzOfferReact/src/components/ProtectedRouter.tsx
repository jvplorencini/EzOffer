import type { JSX } from "react";
import { Navigate } from "react-router-dom";

type Props = {
  children: JSX.Element;
  tipo: string;
};

export default function ProtectedRoute({ children, tipo }: Props) {
  const user = sessionStorage.getItem("user");

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}