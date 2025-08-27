import { Box, Typography } from "@mui/material";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid2";

export const Footer = () => {
  return (
    <footer>
      <Box sx={{ backgroundColor: "#4631a0" }}>
        <Divider />
        <Grid container spacing={2} sx={{ color: "#ffff" }}>
          <Grid size={9}>
            <Typography variant="body1">
              2025 Todos los derechos reservados.
            </Typography>
          </Grid>
          <Grid size={3}>
            <XIcon></XIcon>
            <InstagramIcon></InstagramIcon>
          </Grid>
        </Grid>
      </Box>
    </footer>
  );
};
