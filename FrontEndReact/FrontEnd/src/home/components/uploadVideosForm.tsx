import { useState } from "react";
import { storage } from "./firebaseconfig";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { useVideoUpload } from "../hooks/useVideoUpload";
import { v4 } from "uuid";
import {
  Dialog,
  Button,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  Typography,
  LinearProgress,
} from "@mui/material";
import { updateUserXP } from "../utils/updateXP";

export const UploadVideoForm = ({
  openDialog,
  closeDialog,
  courseID,
  onVideoUploaded,
}: any) => {
  const [videoData, setVideoData] = useState({
    title: "",
    description: "",
    videoFile: null as File | null,
  });

  const { uploadVideo, loading } = useVideoUpload();
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setVideoData((prev) => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoData((prev) => ({ ...prev, videoFile: file }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!videoData.videoFile) {
      console.error("Por favor selecciona un archivo de video.");
      return;
    }

    const storageRef = ref(
      storage,
      `videos/${v4() + videoData.videoFile.name}`
    );
    const uploadTask = uploadBytesResumable(storageRef, videoData.videoFile);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
        console.log(`Progreso de carga: ${progress}%`);
      },
      (error) => {
        console.error("Error al subir el video a Firebase:", error);
      },
      async () => {
        const downloadURL = await getDownloadURL(storageRef);

        const formData = {
          title: videoData.title,
          description: videoData.description,
          video_url: downloadURL,
        };

        // Llama a `uploadVideo` con `courseID`
        uploadVideo(courseID, formData)
          .then(() => {
            setUploadProgress(0);
            onVideoUploaded();
            closeDialog();
          })
          .catch((error) => console.error("Error al subir el video:", error));
        await setXP();
      }
    );
  };

  const setXP = async () => {
    const resultado = await updateUserXP(80); // 50 XP ganados
    if (resultado) {
      console.log("XP actualizada:", resultado);
      alert(
        `Felicidades has ganado experiencia!\nNivel actual:${resultado.nivel}\nExperiencia actual:${resultado.experiencia}`
      );
      // Aquí puedes actualizar el estado o mostrar una notificación
    }
  };
  return (
    <Dialog open={openDialog} onClose={closeDialog} fullWidth>
      <DialogTitle>SUBIR VIDEO</DialogTitle>
      <DialogContent>
        <Stack spacing={2} margin={2}>
          <TextField
            id="title"
            variant="outlined"
            label="Título del Video"
            value={videoData.title}
            onChange={handleChange}
          />
          <TextField
            id="description"
            variant="outlined"
            label="Descripción"
            value={videoData.description}
            onChange={handleChange}
          />
          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            style={{ marginTop: "16px" }}
          />
          {uploadProgress > 0 && (
            <>
              <Typography variant="body2">
                Progreso de carga: {Math.round(uploadProgress)}%
              </Typography>
              <LinearProgress variant="determinate" value={uploadProgress} />
            </>
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={handleSubmit} disabled={loading}>
          {loading ? "Subiendo..." : "Subir Video"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
