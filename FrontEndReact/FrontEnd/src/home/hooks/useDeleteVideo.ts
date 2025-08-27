import { useState } from "react";
import { getStorage, ref, deleteObject } from "firebase/storage";

export const useDeleteVideo = () => {
  const [loading, setLoading] = useState(false);

  const deleteVideo = async (videoID: number, course_id: number, videoURL: string) => {
    setLoading(true);

    try {
      // Eliminar el archivo de Firebase Storage
      const storage = getStorage(); 
      const storageRef = ref(storage, videoURL); 

      await deleteObject(storageRef) 
        .then(() => {
          console.log("Archivo eliminado");
        })
        .catch((error) => {
          console.error("Error al eliminar el archivo:", error);
          throw new Error("No se pudo eliminar el archivo.");
        });

      // Confirmar eliminación en el backend (base de datos)
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/courses/${course_id}/videos/${videoID}/delete/`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${sessionStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Error al eliminar el video de la base de datos.");
      }

      console.log("Video eliminado correctamente de la base de datos.");
    } catch (error) {
      console.error("Error al eliminar el video:", error);
      throw error; 
    } finally {
      setLoading(false);
    }
  };

  return { deleteVideo, loading };
};
