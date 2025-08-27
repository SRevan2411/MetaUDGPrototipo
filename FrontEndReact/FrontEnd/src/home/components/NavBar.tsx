import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { AppBar } from "@mui/material";
import { useState } from "react";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import { useUserProfile } from "../hooks/useUserProfile";
import AccountMenu from "./AccountMenu";
import { Link } from "react-router-dom";
import { MenuDrawer } from "./MenuDrawer";

export const NavBar = () => {
  //main menu functions
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const toggleMainMenu = (newOpen: boolean) => () => {
    setMenuOpen(newOpen);
    console.log("click");
  };
  //useProfile stuff
  const { userData, userDataloading } = useUserProfile();

  const handleLoginSuccess = () => {
    window.location.reload();
  };

  //DialogStuff
  const [open, setOpen] = useState(false);
  const openDialog = () => {
    setOpen(true);
  };
  const closeDialog = () => {
    setOpen(false);
  };
  const [openR, setOpenR] = useState(false);
  const openDialogR = () => {
    setOpenR(true);
  };
  const closeDialogR = () => {
    setOpenR(false);
  };

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
              onClick={toggleMainMenu(true)}
            >
              <MenuIcon />
            </IconButton>
            <MenuDrawer
              toggleMainMenu={toggleMainMenu}
              menuOpen={menuOpen}
            ></MenuDrawer>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Link
                to={"/"}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                MetaUDG
              </Link>
            </Typography>
            <LoginForm
              openDialog={open}
              closeDialog={closeDialog}
              onLoginSuccess={handleLoginSuccess}
              openRegisterDialog={openDialogR}
            />
            {!userDataloading ? (
              <>
                <Button color="inherit" component={Link} to={"/course/list/"}>
                  Listado de cursos
                </Button>
                <AccountMenu userData={userData} />
              </>
            ) : (
              <>
                <Button color="inherit" component={Link} to={"/course/list/"}>
                  Listado de cursos
                </Button>
                <Button color="inherit" onClick={openDialogR}>
                  Registrarse
                </Button>
                <Button color="inherit" onClick={openDialog} aria-hidden={true}>
                  Iniciar sesión
                </Button>
              </>
            )}
            <RegisterForm
              openDialog={openR}
              closeDialog={closeDialogR}
              openLoginForm={openDialog}
            />
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
};
