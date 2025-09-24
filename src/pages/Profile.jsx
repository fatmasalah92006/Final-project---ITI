import useAuth from "../context/useAuth";

export default function Profile() {
  const { user, logout } = useAuth();

  if (!user) return <p className="mt-20 text-center">Not logged in</p>;

  return (
    <div className="mt-20 max-w-lg mx-auto bg-white shadow rounded p-6">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <p><strong>Username:</strong> {user.username || user.firstName}</p>
      <p><strong>Email:</strong> {user.email || "—"}</p>
      <button onClick={logout} className="mt-4 bg-red-500 text-white px-4 py-2 rounded">
        Logout
      </button>
    </div>
  );
}