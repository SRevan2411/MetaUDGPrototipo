import React from "react";
import {
  CircularProgress,
  Box,
  Typography,
  Stack,
  Avatar,
  Paper,
} from "@mui/material";
import { useUserProfile } from "../hooks/useUserProfile";

export const UserProfile: React.FC = () => {
  const { userData, userDataloading } = useUserProfile();
  if (userDataloading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#1b2838", // Fondo oscuro al estilo Steam
        color: "#c7d5e0",
        padding: 4,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          maxWidth: 800,
          width: "100%",
          borderRadius: 4,
          overflow: "hidden",
          backgroundColor: "#2a475e",
        }}
      >
        <Box
          sx={{
            position: "relative",
            height: 200,
            backgroundImage: "url('/static/background-profile.jpg')", // Imagen de fondo del perfil
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          sx={{ padding: 3, position: "relative", top: -80 }}
        >
          <Avatar
            src={userData.picture} // URL de la imagen de perfil
            alt={userData.name}
            sx={{
              width: 150,
              height: 150,
              border: "5px solid #2a475e",
              backgroundColor: "#c7d5e0",
            }}
          />
          <Box>
            <Typography
              variant="h4"
              sx={{ fontWeight: "bold", color: "#ffffff" }}
            >
              {userData.name}
            </Typography>
            <Typography variant="h6" sx={{ color: "#c7d5e0" }}>
              {userData.nickname}
            </Typography>
          </Box>
        </Stack>
        <Box
          sx={{
            padding: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#1b2838",
          }}
        >
          <Typography variant="h6" sx={{ color: "#c7d5e0" }}>
            Nivel: <strong>{userData.lvl}</strong>
          </Typography>

          <Typography variant="h6" sx={{ color: "#c7d5e0" }}>
            Experience: <strong>{userData.XP}</strong>
          </Typography>
          <CircularProgress variant="determinate" value={Number(userData.XP)} />
        </Box>
      </Paper>
    </Box>
  );
};
