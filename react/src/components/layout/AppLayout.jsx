import TopNav from "./TopNav";
import "./AppLayout.css";

const AppLayout = ({ children }) => {
  return (
    <div className="app-layout">
      <TopNav />
      <main className="app-layout__content">{children}</main>
    </div>
  );
};

export default AppLayout;
