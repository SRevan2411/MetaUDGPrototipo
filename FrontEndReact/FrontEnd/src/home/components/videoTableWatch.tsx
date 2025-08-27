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
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import { useGetAllVideos } from "../hooks/useGetAllVideos";
import { useParams } from "react-router-dom";
import { addToHistory } from "../hooks/useAddHistory";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { useUserProfile } from "../hooks/useUserProfile";
import Alert from "@mui/material/Alert";
import { updateUserXP } from "../utils/updateXP";

export const VideoTableWatch = () => {
  const { course_id } = useParams<{ course_id: string }>();
  const { userCourseVideosData, loading, toggleLike } = useGetAllVideos(
    Number(course_id)
  );

  const [openPlayer, setOpenPlayer] = useState(false);
  const [commentData, setCommentData] = useState<any>(null);
  const [currentVideo, setCurrentVideo] = useState<any>(null);
  const { userDataloading } = useUserProfile();
  const [commentContent, setCommentContent] = useState<string>("");

  const handleSetComment = async () => {
    console.log(commentContent);
    console.log(currentVideo.video_id);
    const token = sessionStorage.getItem("token");
    if (commentContent == "") {
      alert("Por favor ingrese un comentario antes de publicar");
      setCommentContent("");
      return;
    }
    try {
      await fetch(
        `http://127.0.0.1:8000/api/usuarios/videos/${currentVideo.video_id}/comments/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify({ content: commentContent }),
        }
      )
        .then((response) => {
          if (!response.ok) {
            throw new Error(
              `Hubo un problema al crear el comentario, ${response.status}`
            );
          }
          return response.json();
        })
        .then(() => {
          alert("Comentario creado");
        });
    } catch (error) {
      console.error("Hubo un error al crear el comentario", error);
    }
    setCommentContent("");
    await handleGetComments(currentVideo.video_id);
    await setXP();
  };

  const setXP = async () => {
    const resultado = await updateUserXP(50); // 50 XP ganados
    if (resultado) {
      console.log("XP actualizada:", resultado);
      alert(
        `Felicidades has ganado experiencia!\nNivel actual:${resultado.nivel}\nExperiencia actual:${resultado.experiencia}`
      );
      // Aquí puedes actualizar el estado o mostrar una notificación
    }
  };

  const handleGetComments = async (video_id: number) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/videos/${video_id}/comments/`
      );
      const comments = await response.json();
      setCommentData(comments);
      console.log("Comentarios:", comments);
    } catch (error) {
      console.error("Error al obtener comentarios:", error);
    }
  };

  const handleOpenPlayer = async (video: any) => {
    console.log(video.video_url);
    setCurrentVideo({
      video_url: video.video_url,
      video_id: video.id,
      video_title: video.title,
      video_description: video.description,
    });
    //Lllamar a la funcion para obtener los comentarios
    setOpenPlayer(true);

    try {
      await handleGetComments(video.id);
    } catch (error) {
      console.error("Error al cargar los comentarios", error);
    }

    // Llamar a la función para obtener el historial
    try {
      await addToHistory(parseInt(video.id));
    } catch (error) {
      console.error("Error al agregar el video al historial:", error);
    }
  };

  return (
    <>
      {!loading ? (
        <>
          {userCourseVideosData.length > 0 ? (
            <></>
          ) : (
            <>
              <Alert severity="info">Este curso aún no tiene videos</Alert>
            </>
          )}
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
                    <TableCell>
                      {new Date(video.uploaded_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{video.description}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleOpenPlayer(video)}
                      >
                        Ver Video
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
            maxWidth="xl"
          >
            <DialogTitle>Reproductor de Video</DialogTitle>
            <DialogContent>
              {currentVideo?.video_url ? (
                <>
                  <video width="50%" height="50%" controls>
                    <source src={currentVideo.video_url} type="video/mp4" />
                    Tu navegador no soporta la reproducción de videos.
                  </video>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <Typography variant="h4">
                      {currentVideo.video_title}
                    </Typography>
                    <Typography>{currentVideo.video_description}</Typography>
                  </Box>

                  <Typography variant="h5">
                    Sección de retroalimentación
                  </Typography>
                  {/* Sección para los comentarios */}
                  {!userDataloading ? (
                    <>
                      <Box
                        component="form"
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                        }}
                      >
                        <TextField
                          id="comment-text-area"
                          label="Deja tu retroalimentación aquí"
                          multiline
                          maxRows={4}
                          variant="filled"
                          fullWidth
                          onChange={(e) => setCommentContent(e.target.value)}
                          value={commentContent}
                        ></TextField>
                        <Button
                          variant="contained"
                          color="success"
                          onClick={() => handleSetComment()}
                          sx={{ alignSelf: "flex-start" }}
                        >
                          Publicar Retroalimentación
                        </Button>
                      </Box>
                    </>
                  ) : (
                    <p>Cargando Usuario</p>
                  )}

                  {commentData && commentData.length > 0 ? (
                    <List>
                      {commentData.map((comment: any) => (
                        <ListItem key={comment.id} divider>
                          <ListItemAvatar>
                            <Avatar></Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={comment.nickname}
                            secondary={comment.content}
                          ></ListItemText>
                        </ListItem>
                      ))}
                    </List>
                  ) : (
                    <>
                      <Alert severity="info">
                        Parece que aún no hay comentarios
                      </Alert>
                    </>
                  )}
                </>
              ) : (
                <Alert severity="error">No se ha podido cargar el video.</Alert>
              )}
            </DialogContent>
          </Dialog>
        </>
      ) : (
        <p>Cargando videos...</p>
      )}
    </>
  );
};
