import { useEffect, useState } from "react";
import useAuth from "./useAuth";

const useAdmin = () => {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      user.getIdTokenResult().then(result => {
        setIsAdmin(result.claims.admin === true);
      });
    }
  }, [user]);

  return isAdmin;
};

export default useAdmin;
