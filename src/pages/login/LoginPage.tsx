import { CodeXml } from "lucide-react";

const LoginPage = () => {
  return (
    <main className="flex min-h-dvh items-center justify-center p-2">
      <div>
        <div className="mb-6 flex items-center gap-2 text-xl font-extrabold">
          <span className="rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 p-1.5 text-white">
            <CodeXml size={20} />
          </span>
          DevTask
        </div>
      </div>
    </main>
  );
};

export default LoginPage;
