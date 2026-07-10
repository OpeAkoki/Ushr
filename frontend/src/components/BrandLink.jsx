import { Link } from "react-router-dom";

export function BrandLink({ wordmarkClassName = "dash-wordmark" }) {
  return (
    <Link to="/" className="brand">
      <img src="/favicon.png" alt="" className="brand-logo" />
      <span className={wordmarkClassName}>Ushr</span>
    </Link>
  );
}
