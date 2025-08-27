import { Routes, Route } from "react-router-dom";
import { Home } from "../home/pages/Home";
import { CourseAdmin } from "../home/pages/CourseAdmin";
import { VideoAdmin } from "../home/pages/VideoAdmin";
import { CourseDisplay } from "../home/pages/CourseDisplay";
import { CourseVideos } from "../home/pages/CourseVideos";
import { UserInfo } from "../home/pages/UserInfo";
import { HistoryTable } from "../home/components/HistoryTable";
import { CourseSearch } from "../home/pages/CourseSearch";
import { Recomendations } from "../recommender/pages/Recomendations";
import { VideoPlayer } from "../recommender/pages/VideoPlayer";
import { UserRanking } from "../recommender/pages/UserRanking";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="" element={<Home />} />
      <Route path="/coursesadmin" element={<CourseAdmin />} />
      <Route path="/courses/:course_id/videos" element={<VideoAdmin />} />
      <Route path="/courses/:course_id/list" element={<CourseVideos />} />
      <Route path="/courses/" element={<CourseVideos />} />
      <Route path="/user/profile/view" element={<UserInfo />} />
      <Route path="/history" element={<HistoryTable />} />
      <Route path="/course/list/" element={<CourseDisplay />} />
      <Route path="/course/search/" element={<CourseSearch />} />
      <Route path="/recommendations" element={<Recomendations />} />
      <Route path="/video/:id" element={<VideoPlayer />} />
      <Route path="/users/ranking" element={<UserRanking />} />
    </Routes>
  );
};
