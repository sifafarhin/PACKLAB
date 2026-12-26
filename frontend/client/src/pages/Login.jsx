import { ArrowRight, FlaskConical } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary login for frontend development
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#17231D] flex items-center justify-center px-6">

      <div className="w-full max-w-md">

        <div className="text-center mb-8">

          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#17231D] text-white flex items-center justify-center">
            <FlaskConical size={25} />
          </div>

          <h1 className="text-3xl font-bold mt-5">
            PACK<span className="text-[#8FAF62]">LAB</span>
          </h1>

          <p className="mt-2 text-[#17231D]/55">
            Welcome back.
          </p>

          <p className="text-sm text-[#17231D]/45 mt-1">
            Enter the lab and continue your packaging experiments.
          </p>

        </div>

        <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-[#17231D]/10">

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="text-sm font-semibold">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full px-4 py-3.5 rounded-2xl border border-[#17231D]/15 outline-none focus:border-[#8FAF62]"
              />
            </div>

            <div>
              <label className="text-sm font-semibold">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-2 w-full px-4 py-3.5 rounded-2xl border border-[#17231D]/15 outline-none focus:border-[#8FAF62]"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-[#17231D] text-white py-4 rounded-2xl font-semibold hover:bg-[#26372D] transition"
            >
              ENTER PACKLAB
              <ArrowRight size={18} />
            </button>

          </form>

          <p className="text-center text-sm text-[#17231D]/45 mt-6">
            Don't have an account?{" "}
            <span className="font-semibold text-[#8FAF62]">
              Create account
            </span>
          </p>

        </div>

        <button
          onClick={() => navigate("/")}
          className="block mx-auto mt-6 text-sm text-[#17231D]/45 hover:text-[#17231D]"
        >
          ← Back to PackLab
        </button>

      </div>

    </div>
  );
}