import { NavBar } from "../components/NavBar";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import Grid from "@mui/material/Grid2";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import Typography from "@mui/material/Typography";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Divider from "@mui/material/Divider";
import { Footer } from "../components/Footer";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";

export const CourseSearch = () => {
  const [input, setInput] = useState<string>("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const NavigateToVideos = (courseID: any) => {
    navigate(`/courses/${courseID}/list/`);
  };

  //Función para hacer busquedas en la api

  const fetchData = (value: any) => {
    fetch(
      `http://127.0.0.1:8000/api/usuarios/courses/list/all/?title=${encodeURIComponent(
        value
      )}`
    )
      .then((response) => response.json())
      .then((json) => {
        setResults(json);
      });
  };

  const handleChange = (value: any) => {
    setInput(value);
    fetchData(value);
  };

  //DICCIONARIO DE ETIQUETAS E IMAGENES
  const tagImages: { [key: string]: string } = {
    computacion: "/public/Images/CourseImages/computacion.webp",
    ingCivil: "/public/Images/CourseImages/ingCivil.png",
    ingIndustrial: "/public/Images/CourseImages/ingIndustrial.webp",
    ingInformatica: "/public/Images/CourseImages/ingInformatica.png",
    ingElectronica: "/public/Images/CourseImages/ingElectronica.png",
    default: "/public/Images/Course.png",
  };

  return (
    <>
      <NavBar></NavBar>
      <br></br>
      <div className="Page-Title"></div>
      <div className="input-wrapper">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="h3" gutterBottom>
              ¿Buscas un curso en específico?
            </Typography>
            <TextField
              value={input}
              onChange={(e) => handleChange(e.target.value)}
              label="Buscar Curso"
              variant="outlined"
              fullWidth
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                },
              }}
            ></TextField>
          </Box>
        </Box>
      </div>
      <br></br>
      <Divider />
      <br></br>
      {results.length > 0 ? (
        <>
          <Grid
            container
            spacing={{ xs: 2, md: 3 }}
            columns={{ xs: 4, sm: 8, md: 12 }}
          >
            {results.map((course: any) => (
              //Switch para evaluar que tipo de imagen debería cargar

              //----------------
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
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      {course.description}
                    </Typography>
                  </CardContent>
                  <CardActions
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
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
        </>
      ) : (
        <Box sx={{ minHeight: "100vh" }}>
          <Alert severity="info">Aún no hay resultados</Alert>
        </Box>
      )}
      <Footer></Footer>
    </>
  );
};
