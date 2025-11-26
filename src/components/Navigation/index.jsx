import paths from "@/configs/paths";
import { NavLink } from "react-router";

const menus = [
  {
    path: paths.root,
    title: "HomePage",
  },
  {
    path: paths.search,
    title: "SearchPage",
  },
  {
    path: paths.activity,
    title: "ActivityPage",
  },
  {
    path: paths.following,
    title: "FollowingPage",
  },
  {
    path: paths.ghost_posts,
    title: "GhostPost",
  },
];

function Navigation() {
  return (
    <header className="header">
      <nav className="">
        <ul className="flex flex-row gap-2">
          {menus.map((item, index) => (
            <li key={index}>
              <NavLink to={item.path} className="nav-item">
                {item.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;
