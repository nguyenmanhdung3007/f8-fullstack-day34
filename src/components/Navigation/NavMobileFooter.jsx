import paths from "@/configs/paths";
import { Heart, House, Plus, Search, UserRound } from "lucide-react";
import { NavLink } from "react-router";
import { Button } from "../ui/button";

const items = [
  {
    path: paths.root,
    title: House,
  },
  {
    path: paths.search,
    title: Search,
  },
  {
    path: paths.activity,
    title: Plus,
  },
  {
    path: paths.following,
    title: Heart,
  },
  {
    path: paths.profile,
    title: UserRound,
  },
];

function NavMobileFooter() {
  return (
    <nav className="fixed bottom-0 h-12.5 w-full items-center bg-white/85 min-[700px]:hidden">
      <ul className="flex h-12.5 items-center justify-around">
        {items.map((item, index) => {
          const Component = item.title;
          return (
            <li
              key={index}
              className="m-1 flex h-10 w-full items-center justify-center rounded-lg text-gray-400 hover:bg-black/5"
            >
              {Component === Plus ? (
                <Button className="m-1 h-10 w-full cursor-pointer rounded-lg bg-black/5 text-gray-400">
                  <Component />
                </Button>
              ) : (
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? "text-black" : "")}
                >
                  <Component />
                </NavLink>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default NavMobileFooter;
