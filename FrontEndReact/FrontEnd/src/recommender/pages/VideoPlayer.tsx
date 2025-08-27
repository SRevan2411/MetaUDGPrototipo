import { useParams } from "react-router-dom";
import { VideoDetail } from "../interfaces/interfaces.ts";
import { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";
import { NavBar } from "../../home/components/NavBar.tsx";
import { Typography, Button } from "@mui/material";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import { useUserProfile } from "../../home/hooks/useUserProfile.ts";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import { updateUserXP } from "../../home/utils/updateXP.ts";
import { addToHistory } from "../../home/hooks/useAddHistory.ts";

export const VideoPlayer = () => {
  const { id } = useParams();
  const { userDataloading } = useUserProfile();
  const [video, setVideo] = useState<VideoDetail | null>(null);
  const [videoDetailLoading, setVideoDetailLoading] = useState(true);
  const [likeState, setLikeState] = useState<boolean | undefined>();
  const [commentContent, setCommentContent] = useState<string>("");
  const [commentData, setCommentData] = useState<any>(null);

  const handleSetComment = async () => {
    console.log(commentContent);
    const token = sessionStorage.getItem("token");
    if (commentContent == "") {
      alert("Por favor ingrese un comentario antes de publicar");
      setCommentContent("");
      return;
    }
    try {
      await fetch(
        `http://127.0.0.1:8000/api/usuarios/videos/${id}/comments/create`,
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
    if (id) {
      await handleGetComments(Number(id));
      await setXP();
    }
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

  //useEffect que se utiliza para obtener los datos del video, la id se recibe desde la url
  useEffect(() => {
    console.log(id);
    const fetchVideoDetails = async () => {
      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          //como siempre checamos si tenemos un usuario logeado
          setVideoDetailLoading(false);
          return;
        }
        const response = await fetch(
          `http://127.0.0.1:8000/api/usuarios/videos/${id}/`,
          {
            headers: {
              Authorization: `Token ${token}`,
            },
          }
        );
        if (!response.ok) {
          throw new Error("Error al obtener los datos del video");
        }
        const data: VideoDetail = await response.json();
        setVideo(data);
        setLikeState(data.liked);
        try {
          await handleGetComments(data.id);
        } catch (error) {
          console.error("Error al cargar los comentarios", error);
        }

        // Llamar a la función para obtener el historial
        try {
          await addToHistory(Number(data.id));
        } catch (error) {
          console.error("Error al agregar el video al historial:", error);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setVideoDetailLoading(false);
      }
    };
    fetchVideoDetails();
  }, [id]);

  //Funcion utilizada para actualizar el like
  const toggleLike = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      alert("Debes iniciar sesión para dar like.");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/videos/${id}/like/`,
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
      console.log(result.liked);
      setLikeState(result.liked);
    } catch (error) {
      console.error("Error al alternar el like:", error);
      alert("Hubo un problema al intentar actualizar el like.");
    }
  };

  if (videoDetailLoading) return <CircularProgress />;
  if (!video) return <p>No hay nada que mostrar</p>;
  return (
    <>
      <NavBar />
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            marginTop: "20px",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "960px",
              aspectRatio: "16/9",
            }}
          >
            <video src={video.video_url} controls style={{ width: "100%" }} />
          </div>
        </div>
        <Typography variant="h4">{video.title}</Typography>
        <Typography>{video.description}</Typography>
        <Button
          variant="text"
          style={{ color: likeState ? "Green" : "black" }}
          onClick={() => toggleLike()}
        >
          <ThumbUpIcon />
          {likeState ? "Te gusta" : "No te gusta"}
        </Button>
      </div>
      <div>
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
            <Alert severity="info">Parece que aún no hay comentarios</Alert>
          </>
        )}
      </div>
    </>
  );
};
