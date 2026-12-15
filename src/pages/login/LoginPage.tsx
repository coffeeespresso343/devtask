import { Button } from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useAuthStore, type AuthMessage } from "@/store/authStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { CodeXml, Loader } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const schema = z.object({
  name: z.string().optional(),
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters."),
});

type Values = z.infer<typeof schema>;

const LoginPage = () => {
  usePageTitle("Sign in");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const { signIn, signUp } = useAuthStore();
  const [message, setMessage] = useState<AuthMessage>(null);
  const [busy, setBusy] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (v: Values) => {
    setMessage(null);
    const name = (v.name ?? "").trim();
    if (mode === "signup" && name.length < 2) {
      setError("name", { message: "Enter your name" });
      return;
    }
    setBusy(true);
    const result =
      mode === "signin"
        ? await signIn(v.email, v.password)
        : await signUp(v.email, v.password, name);
    setBusy(false);
    setMessage(result);
  };

  return (
    <main className="flex min-h-dvh items-center justify-center p-2">
      <div className="w-full max-w-sm rounded-card border border-line bg-card p-6">
        <div className="mb-6 flex items-center gap-2 text-xl font-extrabold">
          <span className="rounded-lg bg-linear-to-br from-violet-600 to-indigo-600 p-1.5 text-white">
            <CodeXml size={20} />
          </span>
          DevTask
        </div>

        <h1 className="mb-4 text-lg text-center font-bold">
          {mode === "signin" ? "Sign in" : "Create your account"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mode === "signup" && (
            <Input
              label="Name"
              autoComplete="name"
              {...register("name")}
              error={errors.name?.message}
            />
          )}
          <Input
            label="Email"
            autoComplete="email"
            {...register("email")}
            error={errors.email?.message}
          />

          <Input
            label="Password"
            password
            autoComplete={
              mode === "signin" ? "current-password" : "new-password"
            }
            {...register("password")}
            error={errors.password?.message}
          />

          {message && (
            <p
              className={`text-xs ${message.kind === "error" ? "text-danger" : "text-success"}`}
            >
              {message.text}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy && (
              <Loader size={14} strokeWidth={2.5} className="animate-spin" />
            )}

            {mode === "signin" ? "Sign in" : "Sign up"}
          </Button>
        </form>

        <button
          onClick={() => setMode((m) => (m === "signin" ? "signup" : "signin"))}
          className="mt-4 w-full text-center text-xs text-muted hover:underline"
        >
          {mode === "signin"
            ? "No account? Sign up"
            : "Already have an account? Sign in"}
        </button>
      </div>
    </main>
  );
};

export default LoginPage;
