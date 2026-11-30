import {
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/use-auth";
import { authService } from "../../services/auth.service";
import { errorMessage } from "../../lib/data-error";
import { ArrowUpRight, Mail, LockKeyhole, Eye, EyeClosed } from "lucide-react";
import { Button } from "../ui/button";

function FloatingLabelInput({
  id,
  type,
  value,
  onChange,
  placeholder,
  icon,
  rightIcon,
  onRightIconClick,
  autoComplete,
  required,
  minLength,
  disabled,
}: {
  id: string;
  type: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  icon: ReactNode;
  rightIcon?: ReactNode;
  onRightIconClick?: () => void;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
  disabled?: boolean;
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none text-muted-foreground transition-colors group-focus-within:text-foreground">
          {icon}
      </div>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        minLength={minLength}
        disabled={disabled}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-10 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 peer placeholder-transparent"
        placeholder={placeholder}
        style={{
          '--tw-ring-color': 'hsl(var(--ring))',
        } as CSSProperties}
      />
      <label
        htmlFor={id}
        className={`absolute left-10 transition-all duration-200 pointer-events-none text-sm font-medium ${
          isFocused || value
            ? '-top-2 text-xs bg-white dark:bg-black px-2 text-foreground rounded-sm'
            : 'top-2.5 text-muted-foreground'
        }`}
      >
        {placeholder}
      </label>
      {rightIcon && (
        <button
          type="button"
          onClick={onRightIconClick}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:text-foreground"
        >
          {rightIcon}
        </button>
      )}
    </div>
  );
}

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const { session, loading, error: sessionError } = useAuth();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const signingUp = mode === "sign-up";
  const from: unknown = location.state?.from;
  const destination =
    typeof from === "string" &&
    (from === "/app" || from.startsWith("/app/") || from.startsWith("/app?"))
      ? from
      : "/app";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      if (signingUp) {
        const data = await authService.signUp(email.trim(), password);
        if (!data.session)
          setMessage(
            "Check your email to confirm your account, then sign in. Open the confirmation link in this browser.",
          );
      } else {
        await authService.signIn(email.trim(), password);
      }
      setPassword("");
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setBusy(false);
    }
  }

  if (loading)
    return (
      <p role="status" className="p-6 font-[--font-comic]">
        Restoring your session…
      </p>
    );
  if (session) return <Navigate to={destination} replace />;

  return (
    <main className="">
      <div className="flex items-center justify-center min-h-screen p-6">
        <section className="w-full max-w-sm relative" aria-labelledby="auth-heading">
          <div className="relative bg-card border border-border rounded-lg p-6 shadow-sm transition-all duration-200 hover:shadow-md">
          <div className="flex flex-col space-y-2 text-center mb-6">
          <h1 className="text-2xl font-semibold tracking-tight font-comic text-foreground" id="auth-heading">
            {signingUp ? "Start your Lifepath" : "Welcome back."}
          </h1>
          <p className="text-sm text-muted-foreground">
            {signingUp
              ? "A little direction for your next adventure."
              : "Sign in and pick up your next chapter."}
          </p>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <FloatingLabelInput
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  icon={<Mail />}
                  autoComplete="email"
                  required
                  disabled={busy}
                />
            </div>
            <div className="space-y-2">
              <FloatingLabelInput
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  icon={<LockKeyhole />}
                  rightIcon={showPassword ? <Eye /> : <EyeClosed />}
                  onRightIconClick={togglePasswordVisibility}
                  autoComplete={signingUp ? "new-password" : "current-password"}
                  minLength={signingUp ? 8 : undefined}
                  required
                  disabled={busy}
                />
              {signingUp && (
                <p className="text-sm text-muted-foreground">
                  Use at least 8 characters.
                </p>
              )}
            </div>
            {(error || sessionError) && (
              <p role="alert" className="text-destructive">
                {error || sessionError}
              </p>
            )}
            {message && <p role="status">{message}</p>}
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Please wait…" : signingUp ? "Create account" : "Sign in"}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
          <span className="text-muted-foreground">
            <Link
              className="underline underline-offset-4 hover:text-primary transition-colors"
              to={signingUp ? "/sign-in" : "/sign-up"}
              state={location.state}
            >
              {signingUp
                ? "Already have an account? Sign in"
                : "Create an account"}
            </Link>
            </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}