import { useState } from "react";

export const useVideoUpload = () => {
  //const [videoData, setUserData] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  const uploadVideo = async (
    courseID: number,
    videoData: { title: string; description: string; video_url: string }
  ) => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/courses/${courseID}/videos/upload/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${sessionStorage.getItem("token") || ""}`,
          },
          body: JSON.stringify(videoData),
        }
      );

      if (!response.ok) {
        throw new Error("Error al subir el video");
      }

      console.log("Video subido correctamente.");
    } catch (error) {
      console.error("Error al subir el video:", error);
    } finally {
      setLoading(false);
    }
  };

  return { uploadVideo, loading };
};
