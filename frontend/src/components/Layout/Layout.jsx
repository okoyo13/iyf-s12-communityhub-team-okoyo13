import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

function Layout({ children, showSidebar = true }) {
  return (
    <div className="app">
      <Header />
      <div className="app-layout">
        {showSidebar && <Sidebar />}
        <main className="app-main">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default Layout;
