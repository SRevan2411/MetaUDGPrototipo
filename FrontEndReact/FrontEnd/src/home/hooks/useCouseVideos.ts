import { useCallback, useEffect, useState } from "react";

export const useCourseVideos = (course_id: number) => {
  const [userCourseVideosData, setUserCourseVideosData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVideos = useCallback(() => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      setLoading(false);
      setError("No se encontró un token. Por favor, inicia sesión.");
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`http://127.0.0.1:8000/api/usuarios/courses/${course_id}/admin/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener los videos del curso");
        }
        return response.json();
      })
      .then((data) => {
        setUserCourseVideosData(data); // El backend ya incluye el estado "liked"
      })
      .catch((error) => {
        console.error("Error en la obtención de videos:", error);
        setError("No se pudieron cargar los videos del curso.");
      })
      .finally(() => setLoading(false));
  }, [course_id]);
  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);
  const toggleLike = async (videoId: number) => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      alert("Debes iniciar sesión para dar like.");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/videos/${videoId}/like/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("No se pudo actualizar el like.");
      }

      const result = await response.json();
      const { liked } = result;

      // Actualizamos el estado local del video con el nuevo estado de "liked"
      setUserCourseVideosData((prevData) =>
        prevData.map((video) =>
          video.id === videoId ? { ...video, liked } : video
        )
      );
    } catch (error) {
      console.error("Error al alternar el like:", error);
      alert("Hubo un problema al intentar actualizar el like.");
    }
  };

  return { userCourseVideosData, loading, error, toggleLike, fetchVideos };
};
