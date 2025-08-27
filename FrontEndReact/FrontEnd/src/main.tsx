import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { createTheme } from "@mui/material";
import { ThemeProvider } from "@emotion/react";
import Paper from "@mui/material/Paper";
import "./index.css";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#4631a0",
    },
    secondary: {
      main: "#f50057",
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <Paper sx={{ height: "100vh", margin: 0, padding: 0 }} elevation={0}>
          <App />
        </Paper>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
