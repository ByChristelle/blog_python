import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import PostDetail from "./pages/PostDetail";
import EditPost from "./pages/EditPost";
import AdminUsers from "./pages/AdminUsers";
import PrivateRoute from "./routes/PrivateRoute";
import PublicRoute from "./routes/PublicRoute";
import AdminRoute from "./routes/AdminRoute";
import AppLayout from "./components/layout/AppLayout";
import CreateUser from "./pages/CreateUser";


const PrivatePage = ({ children }) => (
  <PrivateRoute>
    <AppLayout>{children}</AppLayout>
  </PrivateRoute>
);

const AdminPage = ({ children }) => (
  <AdminRoute>
    <AppLayout>{children}</AppLayout>
  </AdminRoute>
);

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/" element={<PrivatePage><Home /></PrivatePage>} />
      <Route path="/posts/create" element={<PrivatePage><CreatePost /></PrivatePage>} />
      <Route path="/posts/:postId" element={<PrivatePage><PostDetail /></PrivatePage>} />
      <Route path="/posts/:postId/edit" element={<PrivatePage><EditPost /></PrivatePage>} />
      <Route path="/admin/users" element={<AdminPage><AdminUsers /></AdminPage>} />
      <Route path="/user/create" element={<AdminPage><CreateUser /></AdminPage>} />
    </Routes>
  );
};

export default App;
