import { isAuthConfigured } from "@/lib/auth";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main id="main" className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-16">
      <div aria-hidden className="bg-dot-grid pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-25%] left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(94_234_212/0.12),transparent)]"
      />
      <div className="surface-card w-full max-w-sm p-7 sm:p-8">
        <p className="font-mono text-xs text-primary">
          <span className="text-subtle">{"// "}</span>admin
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Sign in to edit your site</h1>
        <p className="mt-2 text-sm text-muted-foreground">Changes you save go live on the portfolio right away.</p>
        {isAuthConfigured() ? null : (
          <p role="alert" className="mt-5 rounded-lg border border-amber/30 bg-amber/10 p-3 text-sm text-amber">
            Login is disabled until ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SESSION_SECRET (32+ characters) are set.
          </p>
        )}
        <LoginForm />
      </div>
    </main>
  );
}
