import { NavBar } from "../components/NavBar";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Grid from "@mui/material/Grid2";
import { Box, Typography } from "@mui/material";

export const Home = () => {
  return (
    <>
      <NavBar />
      <Header />
      <Box sx={{ m: 4 }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Typography variant="h3">
            La plataforma de estudiantes para estudiantes
          </Typography>
        </div>
        <Grid container spacing={2}>
          <Grid size={4}>
            <Card
              sx={{ display: "flex", flexDirection: "column", height: 450 }}
            >
              <CardMedia
                sx={{
                  height: 300,
                  objectFit: "contain",
                  backgroundSize: "contain",
                }}
                image="/Images/descubre.webp"
                title="defaultCourse"
              ></CardMedia>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  Crea
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Cursos, Tutoriales y más para compartir con los demás miembros
                  de nuestra comunidad
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={4}>
            <Card
              sx={{ display: "flex", flexDirection: "column", height: 450 }}
            >
              <CardMedia
                sx={{
                  height: 300,
                  objectFit: "contain",
                  backgroundSize: "contain",
                }}
                image="/Images/see.avif"
                title="defaultCourse"
              ></CardMedia>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  Descubre
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Contenido hecho por otros creadores disponible en todo momento
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={4}>
            <Card
              sx={{ display: "flex", flexDirection: "column", height: 450 }}
            >
              <CardMedia
                sx={{
                  height: 300,
                  objectFit: "contain",
                  backgroundSize: "contain",
                }}
                image="/Images/progreso.webp"
                title="defaultCourse"
              ></CardMedia>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  Progresa
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Gana experiencia y aumenta de nivel conforme utilizas la
                  plataforma.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
      <Footer />
    </>
  );
};
