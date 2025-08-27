import { NavBar } from "../../home/components/NavBar";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useGetUserID } from "../hooks/useGetUserID";
import { RecommendationVideos } from "../interfaces/interfaces.ts";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
} from "@mui/material";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import SmartToyIcon from "@mui/icons-material/SmartToy";

export const Recomendations = () => {
  const navigate = useNavigate();
  const [recommendedVideos, setRecommendedVideos] =
    useState<RecommendationVideos | null>(null);
  const [recommendLoading, setRecommendLoading] = useState(true);

  const { userDataInfo, userInfoLoading } = useGetUserID();

  // como siempre chechamos si hay un usuario activo
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      alert(
        "Inicia sesión para poder acceder a todas las características del sitio"
      );
      navigate("/");
    }
  }, []);

  // Obtener recomendaciones cuando tengamos el userId
  useEffect(() => {
    const fetchUserRecommendations = async (userId: number) => {
      try {
        const response = await fetch(
          `http://127.0.0.1:8001/recomendar/${userId}`
        );
        const data = await response.json();
        setRecommendedVideos(data);
      } catch (error) {
        console.error(
          "Hubo un error al hacer fetch a las recomendaciones",
          error
        );
      } finally {
        setRecommendLoading(false);
      }
    };

    if (!userInfoLoading && userDataInfo) {
      fetchUserRecommendations(userDataInfo.id);
    }
  }, [userInfoLoading, userDataInfo]);

  // Render en base al estado
  if (userInfoLoading || recommendLoading) {
    return (
      <>
        <NavBar />
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      </>
    );
  }

  return (
    <>
      <NavBar />
      <Box padding={4} textAlign="center">
        <Typography variant="h4" gutterBottom>
          Recomendaciones para ti
        </Typography>
        <Typography
          variant="subtitle1"
          color="text.secondary"
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          powered by AI <SmartToyIcon fontSize="small" />
        </Typography>

        {recommendedVideos?.recomendaciones?.length ? (
          recommendedVideos.recomendaciones.map((video) => (
            <Card key={video.id} sx={{ marginBottom: 2 }}>
              <CardHeader title={video.title} />
              <CardMedia
                component="img"
                sx={{
                  width: "20%",
                  height: "auto",
                  objectFit: "cover",
                  display: "block",
                  margin: "0 auto",
                }}
                image="Images/VideoUi/videoPlayer.png"
              />
              <CardContent>
                <Typography variant="body2">{video.description}</Typography>
                <br></br>
                <Button
                  variant="contained"
                  onClick={() => {
                    navigate(`/video/${video.id}`);
                  }}
                >
                  Ver Video
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <Typography>No hay recomendaciones disponibles.</Typography>
        )}
      </Box>
    </>
  );
};
