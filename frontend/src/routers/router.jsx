import { createBrowserRouter } from "react-router-dom";
import About from "../components/about/About.jsx";
import Userlgin from "../components/Userlogin/Userlgin.jsx";
import Userresister from "../components/Userresister/Userregister.jsx";
import Adminlogin from "../components/adminlogin/Adminlogin.jsx";
import Home from "../components/Home.jsx";
import Vdashboard from "../components/voter-dashboard/vdashboard.jsx";
import App from "../App.jsx";
import LearnMore from "../components/learnmore/learnmore.jsx";
import AdminDashboard from "../components/AdminDashboard/AdminDashboard.jsx";
import VotingBooth from "../components/booth/booth.jsx";
import UpcomingElectionPage from "../components/upcomingelections/UpcomingElectionPage.jsx";
import Protectedroute from "../Auth/Protectedroute.jsx";
import Resultpack from "../components/result/resultpack.jsx";
import ProtectedAdminRoute from "../Auth/ProtectedAdminRoute.jsx";
import VerifyVoter from "../components/VerifyVoter/VerifyVoter.jsx";
import CameraAuth from "../components/VerifyVoter/CameraAuth.jsx";
import Profile from "../components/profile.jsx/profile.jsx";
import Contact from "../components/contactus/contact.jsx";
import ForgotPassword from "../components/forgotpass/forgotpass.jsx";
import Votedvoters from "../components/result/votedvoters.jsx";
import PrivacyPolicy from "../components/terms/PrivacyPolicy.jsx";
import TermsOfUse from "../components/terms/TermsOfUse.jsx";
import SecurityPolicy from "../components/terms/SecurityPolicy.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/user/login", element: <Userlgin /> },
      { path: "/user/register", element: <Userresister /> },
      { path: "/admin/login", element: <Adminlogin /> },
      { path: "/dashboard", element: <Vdashboard /> },
      { path: "/learnmore", element: <LearnMore /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/terms", element: <TermsOfUse /> },
      { path: "/privacy", element: <PrivacyPolicy /> },
      { path: "/security", element: <SecurityPolicy /> },
      { path: "/contact", element: <Contact /> },

      {
        element: <Protectedroute />,
        children: [
          { path: "/voting-booth", element: <VotingBooth /> },
          { path: "/user/profile", element: <Profile /> },
          { path: "/voted-voters", element: <Votedvoters /> },

          {
            path: "/election-details/:title",
            element: <UpcomingElectionPage />,
          },
          { path: "/election-result/:title", element: <Resultpack /> },
          { path: "/CameraAuth", element: <CameraAuth /> },

          { path: "/voting/verification", element: <VerifyVoter /> },
        ],
      },
      {
        element: <ProtectedAdminRoute />,
        children: [{ path: "/admin/dashboard", element: <AdminDashboard /> }],
      },
    ],
  },
]);

export default router;
