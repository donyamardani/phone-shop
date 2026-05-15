import React from "react";
import { Circles } from "react-loader-spinner";

export default function Loading() {
  

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <Circles
        height="80"
        width="80"
        color="#14b8a6"
        ariaLabel="loading"
        visible={true}
      />
    </div>
  );
}
