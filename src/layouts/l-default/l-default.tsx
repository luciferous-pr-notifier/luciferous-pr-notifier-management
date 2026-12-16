import { Outlet } from "react-router";

export function LDefault() {
  return (
    <>
      <nav>navbar</nav>
      <div className="container pt-3">
        <Outlet />
      </div>
    </>
  );
}
