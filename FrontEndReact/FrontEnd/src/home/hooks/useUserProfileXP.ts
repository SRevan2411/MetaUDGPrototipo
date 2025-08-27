import { useState, useEffect } from "react";

export const useUserProfileXP = () => {
  const [userData, setUserData] = useState<any>([]);
  const [userDataloading, setLoading] = useState(true);
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      return;
    }
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/usuarios/profile/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${sessionStorage.getItem("token")}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setUserData(data);
      })
      .finally(() => setLoading(false));
  }, []);

  return { userData, userDataloading };
};
