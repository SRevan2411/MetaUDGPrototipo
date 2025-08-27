import { NavBar } from "../components/NavBar";
import { useGetCourses } from "../hooks/useGetCourses";
import { CircularProgress, Typography } from "@mui/material";
import { Box } from "@mui/material";
import Grid from "@mui/material/Grid2";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import { Footer } from "../components/Footer";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";

export const CourseDisplay = () => {
  const { coursesData, loading } = useGetCourses();
  const navigate = useNavigate();

  const NavigateToVideos = (courseID: any) => {
    navigate(`/courses/${courseID}/list/`);
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress />
        <Footer />
      </Box>
    );
  }

  //DICCIONARIO DE ETIQUETAS E IMAGENES
  const tagImages: { [key: string]: string } = {
    computacion: "/Images/CourseImages/computacion.webp",
    ingCivil: "/Images/CourseImages/ingCivil.png",
    ingIndustrial: "/Images/CourseImages/ingIndustrial.webp",
    ingInformatica: "/Images/CourseImages/ingInformatica.png",
    ingElectronica: "/Images/CourseImages/ingElectronica.png",
    default: "/Images/Course.png",
  };

  return (
    <>
      <NavBar />
      <Box
        sx={{ display: "flex", flexDirection: "row", justifyContent: "center" }}
      >
        <Typography variant="h3" gutterBottom>
          Listado de Cursos Disponibles
        </Typography>
      </Box>
      <br></br>
      <Divider />
      <br></br>
      {coursesData.length > 0 ? (
        <Grid
          container
          spacing={{ xs: 2, md: 3 }}
          columns={{ xs: 4, sm: 8, md: 12 }}
        >
          {coursesData.map((course: any) => (
            <Grid key={course.id} size={{ xs: 2, sm: 4, md: 4 }}>
              <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                  sx={{ height: 300 }}
                  image={tagImages[course.tag] || tagImages["default"]}
                  title="defaultCourse"
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                    {course.title}
                  </Typography>
                  <Chip label={course.tag} variant="outlined" />
                  <Typography variant="h6">
                    {`Curso creado por: ${course.nickname}`}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {course.description}
                  </Typography>
                </CardContent>
                <CardActions
                  sx={{ display: "flex", justifyContent: "space-between" }}
                >
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {course.total_likes}{" "}
                    {course.total_likes === 1 ? "Like" : "Likes"}
                  </Typography>
                  <Button
                    size="small"
                    onClick={() => NavigateToVideos(course.id)}
                  >
                    Ver más
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <h2>No hay cursos para mostrar</h2>
      )}
      <Footer />
    </>
  );
};
