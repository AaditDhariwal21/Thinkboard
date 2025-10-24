import { Link } from "react-router";
import { PlusIcon, LogOutIcon, UserIcon } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-3xl font-bold text-primary font-mono tracking-tight hover:text-primary/80 transition-colors">
            ThinkBoard
          </Link>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link to={"/create"} className="btn btn-primary">
                  <PlusIcon className="size-5" />
                  <span>New Note</span>
                </Link>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <UserIcon className="size-4" />
                    <span>{user.name}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="btn btn-ghost btn-sm text-gray-300 hover:text-white hover:bg-gray-700"
                  >
                    <LogOutIcon className="size-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="btn btn-ghost text-gray-300 hover:text-white hover:bg-gray-700">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;