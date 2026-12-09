import React from "react";

export function SplashScreen() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white overflow-hidden select-none">
      {/* Top Left Circle - dynamically anchored to top-left corner */}
      <div
        className="absolute -top-16 -left-16 w-60 h-60 md:w-80 md:h-80 rounded-full pointer-events-none"
        style={{ backgroundColor: '#9CE8DC' }}
      />

      {/* Bottom Right Circle - dynamically anchored to bottom-right corner */}
      <div
        className="absolute -bottom-20 -right-20 w-72 h-72 md:w-96 md:h-96 rounded-full pointer-events-none"
        style={{ backgroundColor: '#9CE8DC' }}
      />

      {/* Center Brand Logo Only */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 animate-in fade-in zoom-in-95 duration-500">
        <img
          src="/logo.png"
          alt="Physimetric Logo"
          className="w-28 h-28 md:w-36 md:h-36 object-contain"
        />
      </div>
    </div>
  );
}
