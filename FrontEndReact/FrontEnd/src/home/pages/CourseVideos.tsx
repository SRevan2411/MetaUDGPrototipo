import { NavBar } from "../components/NavBar";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import { VideoTableWatch } from "../components/videoTableWatch";
import { Footer } from "../components/Footer";
import { Box } from "@mui/material";

export const CourseVideos = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      alert(
        "Inicia sesión para poder acceder a todas las características del sitio"
      );
      navigate("/");
    }
  }, []);

  return (
    <Box display="flex" flexDirection="column">
      <NavBar />
      <Box flex="1" minHeight="90vh">
        <VideoTableWatch />
      </Box>

      <Footer />
    </Box>
  );
};
