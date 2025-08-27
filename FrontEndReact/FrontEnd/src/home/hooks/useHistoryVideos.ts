import { useEffect, useState } from "react";

export const useHistoryVideos = () => {
  const [historyVideos, setHistoryVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUserHistory();
  }, []);

  // Función para obtener el historial de videos vistos por el usuario
  const fetchUserHistory = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      setError("No se encontró un token. Por favor, inicia sesión.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/usuarios/history",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Error al obtener el historial del usuario");
      }

      const data = await response.json();
      setHistoryVideos(data); // Guardamos los videos obtenidos en el estado
    } catch (error) {
      console.error("Error en la obtención del historial:", error);
      setError("No se pudo cargar el historial.");
    } finally {
      setLoading(false);
    }
  };

  return { historyVideos, loading, error };
};
