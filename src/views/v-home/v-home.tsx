import { Link } from "react-router";

export function VHome() {
  return (
    <>
      <h2 className="title">Home</h2>
      <p>
        <Link to="/about">to about</Link>
      </p>
    </>
  );
}
