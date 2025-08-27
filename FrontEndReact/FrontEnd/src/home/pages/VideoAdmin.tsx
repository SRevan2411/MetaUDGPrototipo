import { NavBar } from "../components/NavBar";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { UserCoursesVideos } from "../components/videoTable";

export const VideoAdmin = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      navigate("/");
    }
  }, []);

  return (
    <>
      <NavBar />
      <UserCoursesVideos />
    </>
  );
};
