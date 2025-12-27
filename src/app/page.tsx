import { LoginForm } from "@/components/auth/login-form";
import { Logo } from "@/components/logo";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-white to-blue-50 p-4">
      <div className="flex flex-col items-center space-y-4 text-center">
        <Logo />
        <h1 className="text-2xl font-semibold tracking-tight text-primary">
          NBCFDC Credit Lens
        </h1>
        <p className="text-sm text-muted-foreground">
          Sign in to access the Credit Scoring Dashboard
        </p>
      </div>
      <LoginForm />
      <p className="px-8 text-center text-sm text-muted-foreground mt-4">
        By clicking continue, you agree to our{" "}
        <a
          href="/terms"
          className="underline underline-offset-4 hover:text-primary"
        >
          Terms of Service
        </a>{" "}
        and{" "}
        <a
          href="/privacy"
          className="underline underline-offset-4 hover:text-primary"
        >
          Privacy Policy
        </a>
        .
      </p>
    </main>
  );
}
