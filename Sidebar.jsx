import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: "⌂" },
  { name: "Employees", path: "/employees", icon: "♙" },
  { name: "Attendance", path: "/attendance", icon: "◷" },
  { name: "Leaves", path: "/leaves", icon: "▣" },
  { name: "Payroll", path: "/payroll", icon: "₹" }
];

function Sidebar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");

  };

  return (

    <aside className="sidebar">

      <h2 className="brand">StaffSync</h2>

      <p className="menu-heading">MAIN MENU</p>

      {menuItems.map((item) => (

        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `menu-item ${isActive ? "active" : ""}`
          }
        >

          <span>{item.icon}</span>

          {item.name}

        </NavLink>

      ))}

      <button
        className="logout-btn"
        onClick={logout}
      >
        ↪ Logout
      </button>

    </aside>

  );

}

export default Sidebar;