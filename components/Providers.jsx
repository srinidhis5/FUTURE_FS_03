"use client";

import { Toaster } from "react-hot-toast";

export default function Providers({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            border: "1px solid rgba(183, 110, 121, 0.2)",
            background: "#fffaf0",
            color: "#382018"
          }
        }}
      />
    </>
  );
}
