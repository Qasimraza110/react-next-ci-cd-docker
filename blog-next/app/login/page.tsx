"use client";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const login = async () => {
    const res = await fetch("/api/auth", {
      method: "POST",
      body: JSON.stringify({ username: "admin", password: "123" })
    });

    const data = await res.json();
    if (data.token) {
      document.cookie = `token=${data.token}`;
      router.push("/admin");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <button onClick={login} className="bg-blue-500 text-white px-6 py-2 rounded">
        Login
      </button>
    </div>
  );
}
