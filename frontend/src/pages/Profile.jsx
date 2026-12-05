
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, logout } = useAuth();

  if (!user) {
    return <p>Please log in to view your profile.</p>;
  }

  return (
    <section className="profile-page">
      <div className="profile-header">
        <h1>My CommunityConnect Profile</h1>
        <p>Your community identity and account information.</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {user.name?.charAt(0).toUpperCase() || "M"}
        </div>

        <h2>{user.name || user.username}</h2>
        <p>@{user.username}</p>
        <p>{user.email}</p>

        <p className="profile-description">
          CommunityConnect member sharing ideas and learning with others.
        </p>
      </div>

      <div className="profile-information">
        <h2>Profile Information</h2>

        <p>
          <strong>Name:</strong> {user.name}
        </p>

        <p>
          <strong>Username:</strong> {user.username}
        </p>

        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>

      <button type="button" onClick={logout}>
        Logout
      </button>
    </section>
  );
}

export default Profile;
