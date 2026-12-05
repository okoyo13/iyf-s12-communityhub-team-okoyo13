
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Profile from "./pages/Profile";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";

import CreatePostPage from "./exercises/Wilfred-Mutuma/pages/CreatePostPage";
import Week9Challenges from "./exercises/Wilfred-Mutuma/daily-challenges/Week9Challenges";

import Layout from "./components/Layout/Layout";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Authentication pages */}
      <Route
        path="/login"
        element={
          <Layout showSidebar={false}>
            <Login />
          </Layout>
        }
      />

      <Route
        path="/register"
        element={
          <Layout showSidebar={false}>
            <Register />
          </Layout>
        }
      />

      {/* Protected pages */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/profile"
          element={
            <Layout>
              <Profile />
            </Layout>
          }
        />

        <Route
          path="/create-post"
          element={
            <Layout>
              <CreatePostPage />
            </Layout>
          }
        />
      </Route>

      {/* Public community pages */}
      <Route
        path="/posts"
        element={
          <Layout>
            <Posts />
          </Layout>
        }
      />

      <Route
        path="/posts/:postId"
        element={
          <Layout>
            <PostDetail />
          </Layout>
        }
      />

      <Route
        path="/week-09-challenges"
        element={
          <Layout>
            <Week9Challenges />
          </Layout>
        }
      />

      {/* About */}
      <Route
        path="/about"
        element={
          <Layout showSidebar={false}>
            <About />
          </Layout>
        }
      />

      {/* 404 page */}
      <Route
        path="*"
        element={
          <Layout showSidebar={false}>
            <h1>404 - Page Not Found</h1>
            <a href="/">Return Home</a>
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
