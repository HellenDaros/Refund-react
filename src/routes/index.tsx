import { BrowserRouter } from "react-router";
import { Loading } from "../components/Loading.tsx";
import { AuthRoutes } from "./AuthRoutes.tsx";
import { EmployeeRoutes } from "./EmployeeRoutes.tsx";
import { MenagerRoutes } from "./MenagerRoutes.tsx";

const isLoading = false;
// const session = undefined;

const session = {
  user: {
    role: "menager",
  },
};

export function Routes() {
  function Route() {
    switch (session?.user.role) {
      case "employee":
        return <EmployeeRoutes />;
      case "menager":
        return <MenagerRoutes />;
      default:
        return <AuthRoutes />;
    }
  }

  if (isLoading) {
    return <Loading />;
  }
  return (
    <BrowserRouter>
      <Route />
    </BrowserRouter>
  );
}
