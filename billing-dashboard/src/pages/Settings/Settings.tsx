import { useState } from "react";
import Button from "../../components/ui/Button";

function Settings() {
  const [profile, setProfile] = useState({
    name: "Ravina Mohan",
    email: "ravinamohan06@gmail.com",
    phone: "9876543210",
    role: "Senior System Engineer",
  });

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveProfile = () => {
    alert("Profile Updated Successfully!");
  };

  const handleChangePassword = () => {
    if (password.newPassword !== password.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Password Changed Successfully!");
  };

  return (
    <div className="p-6">

      <h1 className="mb-8 text-3xl font-bold text-black dark:text-white">
        Settings
      </h1>

      {/* Profile Information */}

      <div className="mb-8 rounded-lg bg-white p-6 shadow dark:bg-gray-800">

        <h2 className="mb-6 text-xl font-semibold">
          Profile Information
        </h2>

        <div className="grid gap-4 md:grid-cols-2">

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            className="rounded-lg border border-gray-300 bg-white p-3 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            placeholder="Full Name"
          />

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleProfileChange}
            className="rounded-lg border border-gray-300 bg-white p-3 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            placeholder="Email"
          />

          <input
            type="text"
            name="phone"
            value={profile.phone}
            onChange={handleProfileChange}
            className="rounded-lg border border-gray-300 bg-white p-3 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            placeholder="Phone"
          />

          <input
            type="text"
            name="role"
            value={profile.role}
            onChange={handleProfileChange}
            className="rounded-lg border border-gray-300 bg-white p-3 text-black dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            placeholder="Role"
          />

        </div>

        <div className="mt-6 flex justify-end">
          <Button title="Save Changes" onClick={handleSaveProfile} />
        </div>

      </div>

      {/* Security */}

      <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">

       <h2 className="mb-6 text-xl font-semibold text-black dark:text-white">
          Security
        </h2>

        <div className="space-y-4">

          <input
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            value={password.currentPassword}
            onChange={handlePasswordChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={password.newPassword}
            onChange={handlePasswordChange}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={password.confirmPassword}
            onChange={handlePasswordChange}
            className="w-full rounded-lg border p-3"
          />

        </div>

        <div className="mt-6 flex justify-end">
          <Button
            title="Change Password"
            onClick={handleChangePassword}
          />
        </div>

      </div>

    </div>
  );
}

export default Settings;