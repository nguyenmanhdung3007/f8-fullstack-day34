import paths from "./configs/paths";
import AuthLayout from "./layouts/AuthLayout";
import DefaultLayout from "./layouts/DefaultLayout";
import NoLayout from "./layouts/NoLayout";
import ActivityPage from "./pages/ActivityPage";
import FollowingPage from "./pages/FollowingPage";
import GhostPostsPage from "./pages/GhostPostsPage";

import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import PostDetailPage from "./pages/PostDetailPage";
import ProfilePage from "./pages/ProfilePage";
import SearchPage from "./pages/SearchPage";
const routes = [
  {
    layout: DefaultLayout,
    children: [
      { path: paths.root, component: HomePage },
      { path: paths.search, component: SearchPage },
      { path: paths.activity, component: ActivityPage },
      { path: paths.following, component: FollowingPage },
      { path: paths.ghost_posts, component: GhostPostsPage },
      { path: paths.profile, component: ProfilePage },
      { path: paths.post_detail, component: PostDetailPage },
    ],
  },
  // {
  //   layout: AuthLayout,
  //   children: [
  //     { path: paths.login, component: Login },
  //     { path: paths.register, component: Register },
  //   ],
  // },
  {
    layout: NoLayout,
    children: [{ path: "*", component: NotFound }],
  },
];

export default routes;
