import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav
      className="d-flex justify-content-between align-items-center px-4"
      style={{
        backgroundColor: "#4f46e5",
        height: "60px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      }}
    >
      <div className="d-flex align-items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="white"
          viewBox="0 0 16 16"
        >
          <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5V2zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1H4z" />
        </svg>
        <span className="text-white fw-semibold" style={{ fontSize: "17px" }}>
          Task Manager
        </span>
      </div>

      <button
        onClick={logout}
        className="btn btn-sm text-white"
        style={{
          backgroundColor: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.3)",
          borderRadius: "8px",
          padding: "5px 14px",
          fontSize: "13px",
        }}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;