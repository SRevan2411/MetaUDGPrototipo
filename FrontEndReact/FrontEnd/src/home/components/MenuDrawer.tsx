import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import SearchIcon from "@mui/icons-material/Search";
import MovieIcon from "@mui/icons-material/Movie";
import { Link } from "react-router-dom";
import GradeIcon from "@mui/icons-material/Grade";

export const MenuDrawer = ({
  toggleMainMenu,
  menuOpen,
}: {
  toggleMainMenu: any;
  menuOpen: boolean;
}) => {
  const DrawerList = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={toggleMainMenu(false)}
    >
      <nav aria-label="main menu actions">
        <List>
          <ListItem>
            <ListItemButton component={Link} to={"/course/search"}>
              <ListItemIcon>
                <SearchIcon />
              </ListItemIcon>
              <ListItemText>Buscar cursos</ListItemText>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton component={Link} to={"/recommendations"}>
              <ListItemIcon>
                <MovieIcon />
              </ListItemIcon>
              <ListItemText>Videos recomendados</ListItemText>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton component={Link} to={"/users/ranking"}>
              <ListItemIcon>
                <GradeIcon />
              </ListItemIcon>
              <ListItemText>Top Colaboradores</ListItemText>
            </ListItemButton>
          </ListItem>
        </List>
      </nav>
    </Box>
  );

  return (
    <div>
      <Drawer open={menuOpen} onClose={toggleMainMenu(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
};
