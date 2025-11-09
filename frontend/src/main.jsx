import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import SignUp from './pages/SignUp.jsx';
import SignIn from './pages/SignIn.jsx';
import VerifyOTP from './pages/VerifyOTP.jsx';
import MyFeed from './pages/myfeed.jsx';
import Profile from './pages/Profile.jsx';
import MyTasks from './pages/mytasks.jsx';
import AddTask from './pages/AddTask.jsx';
import Notifications from './pages/notifications.jsx';
import Request from './pages/requests.jsx';
import Myrequests from './pages/Myrequest.jsx';
import './index.css';
import ForgotPassword from './pages/ForgotPassword.jsx';
import NewPassword from './pages/NewPassword.jsx';
import ProtectedRoute from "./ProtectedRoute.jsx";



// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<App />} />
//         <Route path="/signup" element={<SignUp />} />
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/verify-otp" element={<VerifyOTP />} />
//         <Route path="/feed" element={<MyFeed/>} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/new-password" element={<NewPassword />} />
//         <Route path= "/mytasks" element={<MyTasks/>} />
//          <Route path="/addtask" element={<AddTask />} />
//         <Route path="/notifications" element={<Notifications/>} />
//         <Route path="/requests" element={<Request />} />
//         <Route path="/myrequests" element={<Myrequests />} />
//       </Routes>
//     </BrowserRouter>
//   </React.StrictMode>,
// );

const Main = () => (
  <Router>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} /> 
      <Route path="/verify-otp" element={<VerifyOTP />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/new-password" element={<NewPassword />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/feed" element={<MyFeed />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/mytasks" element={<MyTasks />} />
        <Route path="/addtask" element={<AddTask />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/requests" element={<Request />} />
        <Route path="/myrequests" element={<Myrequests />} />
      </Route>
    </Routes>
  </Router>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);
