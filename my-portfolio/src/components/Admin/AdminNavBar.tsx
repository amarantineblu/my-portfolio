import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import supabase from './../../supabase';
import { auth } from './../../firebase';
import { signOut } from 'firebase/auth';

const AdminNavBar = ({
  sidebarOpen,
  onToggleSidebar,
}: {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const { error: supabaseError } = await supabase.auth.signOut();
      if (supabaseError) throw supabaseError;

      await signOut(auth);

      console.log("Logged out from both Supabase and Firebase");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
    <div className="container-fluid">
      
      <Link className="navbar-brand" to='/' >My Dashboard</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Profile</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Logout</a></li>
        </ul>
      </div>
      <div className="btn-group">
      <button className='btn btn-sm me-2' onClick={handleLogout} >
      <i className="bi bi-box-arrow-in-right"></i>
      </button>
      <button
        className="btn btn-sm me-2"
        type="button"
        aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        aria-controls="sidebar"
        aria-expanded={sidebarOpen}
        onClick={onToggleSidebar}
      >
      <i className="bi bi-toggles"></i>
      </button>
      </div>
      
    </div>
   
  </nav>
  )
}
export default AdminNavBar;