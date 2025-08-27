import { useState, useEffect } from "react";

export const useUserProfile = () => {
  const [userData, setUserData] = useState<any>([]);
  const [userDataloading, setLoading] = useState(true);
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      return;
    }
    const storedData = sessionStorage.getItem("userData");
    if (storedData) {
      setUserData(JSON.parse(storedData));
      setLoading(false);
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
        sessionStorage.setItem("userData", JSON.stringify(data));
      })
      .finally(() => setLoading(false));
  }, []);

  return { userData, userDataloading };
};
