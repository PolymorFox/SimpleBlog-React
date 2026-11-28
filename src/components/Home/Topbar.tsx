import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

type LoginState = { email?: string } | null;

const readLoginState = (): LoginState => {
  try {
    const raw = localStorage.getItem("loginState");
    return raw ? (JSON.parse(raw) as LoginState) : null;
  } catch {
    return null;
  }
};

const formatDate = (date: Date): string =>
  date.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const formatTime = (date: Date): string =>
  date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

export const TopBar: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [dateLabel, setDateLabel] = useState(formatDate(now));
  const [timeLabel, setTimeLabel] = useState(formatTime(now));
  const [login, setLogin] = useState<LoginState>(() => readLoginState());
  const navigate = useNavigate();

  // Clock: single interval, cleaned up properly
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Keep login state in sync across tabs / after login elsewhere
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "loginState") setLogin(readLoginState());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    setDateLabel(formatDate(now));
    setTimeLabel(formatTime(now));
  }, [now]);

  const handleLogout = () => {
    localStorage.removeItem("loginState");
    setLogin(null);
    // Navigate back to the home page route
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/85 backdrop-blur-md">
      <div className="flex max-w-full items-center justify-between gap-3 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          {!login && (
            // Login button, simple no pointless svg or icon
            <button
              onClick={() => {
                navigate("/login");
              }}
              type="button"
              className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              Log in
            </button>
          )}
          {login && (
            <div className="flex min-w-0 items-center gap-2">
              <span className="hidden text-[15px] text-gray-600 sm:inline">
                Welcome back
              </span>
              <span className="truncate rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600">
                {login.email ?? "User"}
              </span>
            </div>
          )}
        </div>
        {/* Right: date/time */}
        <div className="flex items-center gap-3 text-sm ml-auto w-60">
          <span className="hidden text-gray-500 md:inline">{dateLabel}</span>
          <span className="rounded-lg bg-gray-100 px-2.5 py-1 font-semibold tabular-nums text-slate-900">
            {timeLabel}
          </span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Log out"
          className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          Log out
        </button>
      </div>
    </header>
  );
};
