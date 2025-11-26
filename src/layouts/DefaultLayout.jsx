import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NavMobileFooter from "@/components/Navigation/NavMobileFooter";
import NavSideBar from "@/components/Navigation/NavSideBar";
import { Button } from "@/components/ui/button";
import HomePage from "@/pages/HomePage";
import { Plus } from "lucide-react";
import { Outlet } from "react-router";

function DefaultLayout() {
  return (
    <div className="min-h-screen min-[700px]:bg-[#f4f4f4]">
      <header className="">
        <Header />
      </header>

      <div className="grid min-h-screen grid-cols-1 min-[700px]:grid-cols-[76px_1fr_76px]">
        <div className="invisible hidden min-[700px]:block" />
        <main className="mt-15 mr-auto ml-auto w-full border-b bg-white min-[700px]:max-w-160 min-[700px]:rounded-3xl min-[700px]:border">
          {/* <HomePage /> */}
          <Outlet />
        </main>
        <div className="invisible hidden min-[700px]:block" />
      </div>

      {/* Add Post Btn */}
      <div className="fixed right-6 bottom-4 hidden min-[700px]:block">
        <Button
          variant="outline"
          className="h-17 w-20.5 cursor-pointer rounded-2xl hover:scale-110"
        >
          <Plus className="size- stroke-3" />
        </Button>
      </div>

      {/* nav sidebar */}
      <NavSideBar className="" />

      {/* nav footer */}
      <footer className="">
        <NavMobileFooter />
      </footer>
    </div>
  );
}

export default DefaultLayout;
