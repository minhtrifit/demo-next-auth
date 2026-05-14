"use client";

import { signIn } from "next-auth/react";

const LoginButton = () => {
  return (
    <button
      className="bg-black text-white rounded-md px-4 py-2"
      onClick={() =>
        signIn("google", {
          callbackUrl: "/dashboard",
        })
      }
    >
      Login With Google
    </button>
  );
};

export default LoginButton;
