import { useState } from "react";

export const useEditVideo = () => {
  const [loading, setLoading] = useState(false);

  const editVideo = async (
    videoID: number,
    courseID: number,
    videoData: { title: string; description: string }
  ) => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/courses/${courseID}/videos/${videoID}/update/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${sessionStorage.getItem("token") || ""}`,
          },
          body: JSON.stringify(videoData), // Envío solo `title` y `description`
        }
      );
  
      if (!response.ok) {
        throw new Error("Error al editar el video");
      }
  
      console.log("Video editado correctamente.");
    } catch (error) {
      console.error("Error al editar el video:", error);
    } finally {
      setLoading(false);
    }
  };
  
  return { editVideo, loading };
};

