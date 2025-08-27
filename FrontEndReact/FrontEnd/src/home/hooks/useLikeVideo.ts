import { useState } from "react";

export const useLikeVideo = () => {
  const [loading, setLoading] = useState(false);

  const toggleLike = async (videoId: number, course_id: number) => {
    if (!sessionStorage.getItem("token")) {
      alert("Debes iniciar sesión para dar like.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/courses/${course_id}/videos/${videoId}/like/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${sessionStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("No se pudo actualizar el like.");
      }

      return await response.json(); // Devuelve el estado actualizado del like
    } catch (error) {
      console.error("Error al dar like:", error);
    } finally {
      setLoading(false);
    }
  };

  return { toggleLike, loading };
};
