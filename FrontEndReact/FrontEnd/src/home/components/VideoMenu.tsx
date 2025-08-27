import * as React from "react";
import { useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { UploadVideoForm } from "./uploadVideosForm";

export const VideoDrawer: React.FC = () => {
  const { course_id } = useParams<{ course_id: string }>(); // Obtener courseID de la URL
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [openVideoForm, setOpenVideoForm] = React.useState(false);
  console.log(course_id)
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpenDrawer(newOpen);
  };

  const handleOpenVideoForm = () => {
    setOpenDrawer(false);
    setOpenVideoForm(true);
  };

  const handleCloseVideoForm = () => {
    setOpenVideoForm(false);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation">
      <List>
        {["Subir Video", "Listar Videos"].map((text) => (
          <ListItem key={text} disablePadding>
            <ListItemButton
              onClick={text === "Subir Video" ? handleOpenVideoForm : undefined}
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
      <Button onClick={toggleDrawer(true)}>Menu Videos</Button>
      <Drawer open={openDrawer} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
      {course_id && (
        <UploadVideoForm
          openDialog={openVideoForm}
          closeDialog={handleCloseVideoForm}
          courseID={parseInt(course_id)} // Pasa el `courseID` a `UploadVideoForm` como número
        />
      )}
    </div>
  );
};
