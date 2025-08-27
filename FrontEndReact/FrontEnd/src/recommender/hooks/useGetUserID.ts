import { useEffect, useState } from "react";
import { UserData } from "../interfaces/interfaces.ts";

export function useGetUserID() {
  const [userDataInfo, setUserDataInfo] = useState<UserData | null>(null);
  const [userInfoLoading, setUserInfoLoading] = useState(true);
  useEffect(() => {
    const fetchUserData = async () => {
      const token = sessionStorage.getItem("token");
      if (!token) {
        //como siempre checamos si tenemos un usuario logeado
        setUserInfoLoading(false);
        return;
      }

      //si tenemos un usuario logeado hacemos un fetch
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/usuarios/profile/",
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );
        if (!response.ok) {
          throw new Error("No se pudo obtener la info del usuario");
        }
        const data: UserData = await response.json();
        setUserDataInfo(data);
      } catch (error) {
        console.error("Hubo un error al obtener los datos del usuario", error);
      } finally {
        setUserInfoLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return { userDataInfo, userInfoLoading };
}
