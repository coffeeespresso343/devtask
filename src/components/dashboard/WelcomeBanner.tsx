import { useAuthStore } from "@/store/authStore";

const WelcomeBanner = () => {
  const user = useAuthStore((s) => s.user);
  const firstName = user?.name.trim().split(/\s+/)[0];
  return (
    <section className="relative overflow-hidden rounded-card border border-line bg-linear-to-br from-[#2a1b5e] via-[#1C1546] to-[#151A2E] p-6 lg:p-8">
      <svg
        aria-hidden="true"
        viewBox="0 0 600 200"
        preserveAspectRatio="xMaxYMax slice"
        className="absolute inset-y-0 right-0 h-full w-3/4 opacity-60"
      >
        <path
          d="M0 200 L120 70 L190 130 L290 30 L400 140 L470 90 L600 200Z"
          fill="#4c2fa3"
          opacity="0.55"
        />
        <path
          d="M80 200 L210 100 L300 160 L400 80 L520 170 L600 130 L600 200Z"
          fill="#8B5CF6"
          opacity="0.35"
        />
      </svg>

      <div className="relative">
        <h1 className="text-2xl font-extrabold text-white lg:text-3xl">
          Welcome back, {firstName}!{" "}
        </h1>
        <p className="mt-1 text-sm text-white/75 lg:text-base">
          Keep going! You're on a roll this week.
        </p>
      </div>
    </section>
  );
};

export default WelcomeBanner;
