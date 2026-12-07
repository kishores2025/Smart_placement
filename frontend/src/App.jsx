import React from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from './store';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Drives from './pages/Drives';
import Profile from './pages/Profile';
import MyApplications from './pages/MyApplications';
import Admin from './pages/Admin';

function Protected({ children, admin = false }) {
  const { token, user } = useSelector(s => s.auth);
  if (!token) return <Navigate to="/login" replace />;
  if (admin && user?.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}
function Layout() {
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch(); const navigate = useNavigate();
  function signOut() { dispatch(logout()); navigate('/'); }
  return <>
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">CampusConnect</Link>
        <div className="d-flex flex-wrap gap-3 align-items-center">
          <Link to="/drives">Placement Drives</Link>
          {user && user.role === 'student' && <><Link to="/profile">My Profile</Link><Link to="/applications">My Applications</Link></>}
          {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
          {user ? <><span className="small text-muted">Hi, {user.name}</span><button className="btn btn-sm btn-outline-danger" onClick={signOut}>Logout</button></> : <><Link to="/login">Login</Link><Link className="btn btn-primary btn-sm" to="/register">Register</Link></>}
        </div>
      </div>
    </nav>
    <main className="container py-4"><Routes>
      <Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
      <Route path="/drives" element={<Drives/>}/>
      <Route path="/profile" element={<Protected><Profile/></Protected>}/>
      <Route path="/applications" element={<Protected><MyApplications/></Protected>}/>
      <Route path="/admin" element={<Protected admin><Admin/></Protected>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes></main>
    <footer className="text-center py-4 border-top text-muted small">Smart Placement Portal · Student Academic Project</footer>
  </>;
}
export default Layout;
