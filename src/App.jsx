import { BrowserRouter as Router, Routes, Route } from "react-router";
import routes from "./routes";

function App() {
  return (
    <div className="">
      <Router>
        <Routes>
          {routes.map((route, index) => {
            const Layout = route.layout;
            return (
              <Route key={index} element={<Layout />}>
                {route.children.map((child, index) => {
                  const Component = child.component;
                  return (
                    <Route
                      key={index}
                      path={child.path}
                      element={<Component />}
                    />
                  );
                })}
              </Route>
            );
          })}
          {/* Default layout */}
          {/* <Route element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/about" element={<About />} />
        </Route> */}

          {/* Auth layout */}
          {/* <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route> */}

          {/* No layout */}
          {/* Notfound nên đặt ở cuối */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;
