import { Link } from "react-router";
import { FaBan } from "react-icons/fa";

const ForbiddenAccess = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-base-100 px-4">
      <FaBan className="text-red-500 text-6xl mb-4" />
      <h1 className="text-3xl font-bold text-red-600 mb-2">403 - Forbidden Access</h1>
      <p className="mb-6 text-gray-500">
        You do not have permission to view this page. Please contact the administrator or try a different route.
      </p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
};

export default ForbiddenAccess;
