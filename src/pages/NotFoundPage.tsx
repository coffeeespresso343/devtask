import { usePageTitle } from "@/hooks/usePageTitle";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  usePageTitle("Page not found");
  return (
    <div className="py-20 text-center">
      <p className="text-5xl font-extrabold">404</p>
      <p className="mt-2 text-muted">This page doesn't exist.</p>
      <Link
        to="/"
        className="mt-4 inline-block font-semibold text-accent hover:underline"
      >
        Back to dashboard
      </Link>
    </div>
  );
};

export default NotFoundPage;
