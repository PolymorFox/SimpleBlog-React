import React, { useState, useEffect } from "react";
import logo from "../../assets/logo.png";

export const TopBar: React.FC = () => {
  const [now, setNow] = useState<Date>(new Date());
  const [isLoggedIn] = useState<boolean>(
    Boolean(localStorage.getItem("loginState")),
  );

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date): string =>
    date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const formatTime = (date: Date): string =>
    date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  return (
    <header className="sticky top-0 z-100 border-b border-gray-200 bg-white/85 backdrop-blur-md">
      <img
        className="fixed h-[50px] w-[200px] left-140"
        src={logo}
        alt="Simple Blog logo"
      />
      <button className="fixed left-3 p-2 hover:cursor-pointer top-2">
        {/* Log out button */}
        <svg
          width="25px"
          height="25px"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 12L2 12M2 12L5.5 9M2 12L5.5 15"
            stroke="#1C274C"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M9.00195 7C9.01406 4.82497 9.11051 3.64706 9.87889 2.87868C10.7576 2 12.1718 2 15.0002 2L16.0002 2C18.8286 2 20.2429 2 21.1215 2.87868C22.0002 3.75736 22.0002 5.17157 22.0002 8L22.0002 16C22.0002 18.8284 22.0002 20.2426 21.1215 21.1213C20.3531 21.8897 19.1752 21.9862 17 21.9983M9.00195 17C9.01406 19.175 9.11051 20.3529 9.87889 21.1213C10.5202 21.7626 11.4467 21.9359 13 21.9827"
            stroke="#1C274C"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </button>
      <div className="mx-auto flex max-w-full flex-wrap items-center justify-between gap-2.5 px-6 py-3.5">
        {isLoggedIn ? (
          <>
            <div className="fixed left-10">
              <span className="text-[15px] text-gray-600 ">Welcome back</span>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600">
                {/* We would need to get their username from the server but as of now let's just get it from localStorage */}
                {JSON.parse(localStorage.getItem("loginState")!)?.email}
              </span>
            </div>
          </>
        ) : (
          <>
            <span className="text-[15px] text-gray-600 fixed left-20">
              Greetings
            </span>
          </>
        )}
        <div className="flex items-center gap-4 text-sm ml-250">
          <span className="text-gray-500 ">{formatDate(now)}</span>
          <span className="rounded-lg bg-gray-100 px-2.5 py-1 font-semibold tabular-nums text-slate-900">
            {formatTime(now)}
          </span>
        </div>
      </div>
    </header>
  );
};
