import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext";
import API from "@/lib/axios";

function Navbar() {
  const navigate = useNavigate();
  const { authUser, setAuthUser, loading } = useAuth();

  const handleLogout = async () => {
  try {
    await API.get("/user/logout");
    setAuthUser(null);
    navigate("/");
  } catch (error) {
    console.error("Logout failed:", error);
  }
};
  return (
    <header className="border-b">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-2xl font-bold">
          JobPortal
        </h1>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="hover:text-primary">Home</a>
          <a href="#" className="hover:text-primary">Jobs</a>
          <a href="#" className="hover:text-primary">Browse</a>
        </div>

        <div className="flex items-center gap-3">
  {!loading && (
    authUser ? (
      <>
        <span className="text-sm font-medium">
          Welcome, {authUser.fullname}
        </span>

        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </>
    ) : (
      <>
        <Button
          variant="outline"
          onClick={() => navigate("/login")}
        >
          Login
        </Button>

        <Button onClick={() => navigate("/register")}>
          Sign Up
        </Button>
      </>
    )
  )}
</div>


      </nav>
    </header>
  )
}

export default Navbar