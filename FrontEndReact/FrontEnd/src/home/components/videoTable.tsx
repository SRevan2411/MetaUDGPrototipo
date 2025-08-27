import { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import { useCourseVideos } from "../hooks/useCouseVideos";
import { useDeleteVideo } from "../hooks/useDeleteVideo";
import { useEditVideo } from "../hooks/useEditVideo";
import { useParams } from "react-router-dom";
import { UploadVideoForm } from "./uploadVideosForm";

export const UserCoursesVideos = () => {
  const { course_id } = useParams<{ course_id: string }>();
  const { userCourseVideosData, loading, error, toggleLike, fetchVideos } =
    useCourseVideos(Number(course_id));
  const { deleteVideo, loading: deleting } = useDeleteVideo();
  const { editVideo, loading: editing } = useEditVideo();

  const [openPlayer, setOpenPlayer] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<any>(null);
  const [openVideoUpload, setOpenVideoUpload] = useState(false);

  const handleOpenPlayer = (videoUrl: string) => {
    setCurrentVideo({ video_url: videoUrl });
    setOpenPlayer(true);
  };

  const handleOpenDeleteDialog = (video: any) => {
    setCurrentVideo(video);
    setOpenDeleteDialog(true);
  };

  const handleOpenEditDialog = (video: any) => {
    setCurrentVideo(video);
    setOpenEditDialog(true);
  };

  const handleDelete = async () => {
    if (currentVideo) {
      try {
        await deleteVideo(
          currentVideo.id,
          Number(course_id),
          currentVideo.video_url
        );
        setOpenDeleteDialog(false);
        alert("El video se eliminó correctamente.");
        handleVideoUploaded();
      } catch (error) {
        console.error("Error al eliminar el video:", error);
        alert("No se pudo eliminar el video. Intenta de nuevo más tarde.");
      }
    }
  };

  const handleEdit = async () => {
    if (currentVideo) {
      await editVideo(currentVideo.id, Number(course_id), {
        title: currentVideo.title,
        description: currentVideo.description,
      });
      handleVideoUploaded();
      setOpenEditDialog(false);
    }
  };

  const handleCloseDialogs = () => {
    setOpenDeleteDialog(false);
    setOpenEditDialog(false);
  };

  const handleOpenVideoForm = () => {
    setOpenVideoUpload(true);
  };

  const handleCloseVideoForm = () => {
    setOpenVideoUpload(false);
  };

  const handleVideoUploaded = () => {
    fetchVideos();
  };

  return (
    <>
      {loading ? (
        <p>Cargando videos...</p>
      ) : error ? (
        <p style={{ color: "red", textAlign: "center" }}>{error}</p>
      ) : (
        <>
          <Button
            variant="contained"
            color="success"
            onClick={handleOpenVideoForm}
          >
            Subir Video
          </Button>
          <UploadVideoForm
            openDialog={openVideoUpload}
            closeDialog={handleCloseVideoForm}
            courseID={Number(course_id)} // Pasa el `courseID` a `UploadVideoForm` como número
            onVideoUploaded={handleVideoUploaded}
          />
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Titulo</TableCell>
                  <TableCell>Fecha</TableCell>
                  <TableCell>Descripcion</TableCell>
                  <TableCell>Acciones</TableCell>
                  <TableCell>Te gusto el video?</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {userCourseVideosData.map((video: any) => (
                  <TableRow key={video.id}>
                    <TableCell>{video.id}</TableCell>
                    <TableCell>{video.title}</TableCell>
                    <TableCell>{video.uploaded_at}</TableCell>
                    <TableCell>{video.description}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleOpenPlayer(video.video_url)}
                      >
                        Ver Video
                      </Button>
                      <Button
                        variant="contained"
                        color="secondary"
                        onClick={() => handleOpenEditDialog(video)}
                        style={{ marginLeft: "8px" }}
                      >
                        Editar
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleOpenDeleteDialog(video)}
                        style={{ marginLeft: "8px" }}
                      >
                        Eliminar
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="text"
                        style={{ color: video.liked ? "Green" : "black" }}
                        onClick={() => toggleLike(video.id)}
                      >
                        <ThumbUpIcon />
                        {video.likes}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {/* Dialogs */}
          <Dialog
            open={openPlayer}
            onClose={() => setOpenPlayer(false)}
            fullWidth
            maxWidth="sm"
          >
            <DialogTitle>Reproductor de Video</DialogTitle>
            <DialogContent>
              {currentVideo?.video_url ? (
                <video controls width="100%">
                  <source src={currentVideo.video_url} type="video/mp4" />
                  Tu navegador no soporta la reproducción de videos.
                </video>
              ) : (
                <p>No se pudo cargar el video.</p>
              )}
            </DialogContent>
          </Dialog>
          <Dialog open={openDeleteDialog} onClose={handleCloseDialogs}>
            <DialogTitle>¿Eliminar Video?</DialogTitle>
            <DialogActions>
              <Button onClick={handleCloseDialogs} disabled={deleting}>
                Cancelar
              </Button>
              <Button onClick={handleDelete} color="error" disabled={deleting}>
                {deleting ? "Eliminando..." : "Confirmar"}
              </Button>
            </DialogActions>
          </Dialog>
          <Dialog open={openEditDialog} onClose={handleCloseDialogs}>
            <DialogTitle>Editar Video</DialogTitle>
            <DialogContent>
              <TextField
                label="Título"
                value={currentVideo?.title || ""}
                onChange={(e) =>
                  setCurrentVideo({ ...currentVideo, title: e.target.value })
                }
                fullWidth
                margin="dense"
              />
              <TextField
                label="Descripción"
                value={currentVideo?.description || ""}
                onChange={(e) =>
                  setCurrentVideo({
                    ...currentVideo,
                    description: e.target.value,
                  })
                }
                fullWidth
                margin="dense"
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialogs} disabled={editing}>
                Cancelar
              </Button>
              <Button onClick={handleEdit} disabled={editing}>
                {editing ? "Guardando..." : "Guardar"}
              </Button>
            </DialogActions>
          </Dialog>
        </>
      )}
    </>
  );
};
