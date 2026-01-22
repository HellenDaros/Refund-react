type UserApiRole = "employee" | "menager" | "admin";

type UserAPIResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: UserApiRole;
  };
};
