import { useState } from "react";
import Button from "../../components/ui/Button";
import { useNavigate } from "react-router-dom";



function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

//  const handleLogin = () => {
//   console.log({
//     email,
//     password,
//     rememberMe,
//   });

//   localStorage.setItem("isLoggedIn", "true");

//   navigate("/dashboard");
// };

const handleLogin = () => {
  if (email === "admin" && password === "admin123") {
    localStorage.setItem("isLoggedIn", "true");
    navigate("/dashboard");
  } else {
    alert("Invalid email or password");
  }
};
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-center text-3xl font-bold">
          Billing Dashboard
        </h1>


        <div className="space-y-5">

          <div>
            <label className="mb-2 block font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div className="flex items-center justify-between text-sm">

            <label className="flex items-center gap-2">

              <input
  type="checkbox"
  checked={rememberMe}
  onChange={(e) => setRememberMe(e.target.checked)}
/>

              Remember Me

            </label>

            <button className="text-blue-600 hover:underline">
              Forgot Password?
            </button>

          </div>

          <Button
            title="Login"
            onClick={handleLogin}
          />

          <p className="text-center text-sm">

            Don't have an account?

            <button className="ml-1 text-blue-600 hover:underline">
              Register
            </button>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;