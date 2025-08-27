import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { RegisterCourseForm } from "./RegisterCourseForm";

export const TemporaryDrawer = ({
  fetchUserCourses,
}: {
  fetchUserCourses: () => void;
}) => {
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [openRegisterForm, setOpenRegisterForm] = React.useState(false);

  const toggleDrawer = (newOpen: any) => () => {
    setOpenDrawer(newOpen);
  };

  const handleOpenRegisterForm = () => {
    setOpenDrawer(false); // Cerrar el drawer al abrir el formulario
    setOpenRegisterForm(true);
  };

  const handleCloseRegisterForm = () => {
    setOpenRegisterForm(false);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation">
      <List>
        {["Crear Curso", "Listar cursos"].map((text) => (
          <ListItem key={text} disablePadding>
            <ListItemButton
              onClick={
                text === "Crear Curso" ? handleOpenRegisterForm : undefined
              }
            >
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <div>
      <Button onClick={toggleDrawer(true)}>Menu Cursos</Button>
      <Drawer open={openDrawer} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
      {/* RegisterCourseForm se renderiza cuando openRegisterForm es true */}
      <RegisterCourseForm
        openDialog={openRegisterForm}
        closeDialog={handleCloseRegisterForm}
        fetchUserCourses={fetchUserCourses}
      />
    </div>
  );
};
