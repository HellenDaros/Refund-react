import { use } from "react";
import { AuthContext } from "../contexts/AuthContext.tsx";

export function useAuth() {
  const context = use(AuthContext);

  return context;
}
