import { useUserProfileXP } from "../hooks/useUserProfileXP";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { NavBar } from "../components/NavBar";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";

import CardContent from "@mui/material/CardContent";
import { Typography } from "@mui/material";
import Avatar from "@mui/material/Avatar";

export const UserInfo = () => {
  const { userData, userDataloading } = useUserProfileXP();

  if (userDataloading) {
    return (
      <Box>
        <NavBar />
        <CircularProgress />
      </Box>
    );
  }
  return (
    <Box>
      <NavBar />
      <br></br>
      <Box display="flex" justifyContent="center">
        <Typography variant="h4">INFORMACIÓN DEL USUARIO</Typography>
      </Box>
      <div style={{ minHeight: 100 }}></div>
      {/*Aparatado para los datos del usuario*/}
      <Box display="flex" justifyContent="center">
        <Card sx={{ minWidth: 400 }}>
          <CardHeader
            avatar={<Avatar aria-label="user"></Avatar>}
            title={userData.name}
          />
          <CardContent>
            {/* Contenedor para alinear la experiencia y el progreso circular */}
            <Box display="flex" alignItems="center" gap={1}>
              <Typography>Experiencia:</Typography>
              <Box position="relative" display="inline-flex">
                <CircularProgress
                  variant="determinate"
                  value={Number(userData.XP)}
                />
                {/* Número en el centro */}
                <Box
                  top={0}
                  left={0}
                  bottom={0}
                  right={0}
                  position="absolute"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Typography
                    variant="caption"
                    component="div"
                    color="textSecondary"
                  >
                    {userData.XP}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Salto de línea para el nivel */}
            <Typography>Nivel: {userData.lvl}</Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};
