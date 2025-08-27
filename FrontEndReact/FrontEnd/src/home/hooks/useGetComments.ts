import { useEffect } from "react";
import { useState } from "react";

export const useGetComments = (video_id: number) => {
  const [commentData, setCommentData] = useState(null);
  const [commentLoading, setCommentLoading] = useState(true);
  useEffect(() => {
    setCommentLoading(true);
    fetch(`http://127.0.0.1:8000/api/usuarios/videos/${video_id}/comments/`)
      .then((response) => response.json())
      .then((data) => setCommentData(data))
      .finally(() => setCommentLoading(false));
  }, [video_id]);

  return { commentData, commentLoading };
};
