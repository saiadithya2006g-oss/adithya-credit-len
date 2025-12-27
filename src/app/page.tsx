
'use client';
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleGoogleSignIn = () => {
    // In a real app, you would initiate the Google OAuth flow here.
    // For this demo, we'll just navigate to the dashboard for a sample user.
    localStorage.setItem("loggedInUser", "rajesh.kumar@test.com");
    router.push('/dashboard');
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-white to-blue-50 p-4">
      <div className="w-full max-w-sm animate-fade-in-up">
        <div className="flex flex-col items-center space-y-4 text-center">
            <Logo />
            <h1 className="text-2xl font-semibold tracking-tight text-primary">
            Welcome to NBCFDC Credit Lens
            </h1>
            <p className="text-sm text-muted-foreground">
            Sign in to access your dashboard
            </p>
        </div>

        <div className="p-6 space-y-6 bg-card/80 backdrop-blur-sm border rounded-lg shadow-lg mt-6">
            <div className="space-y-4">
                <Button variant="outline" className="w-full h-12 text-base" onClick={handleGoogleSignIn}>
                     <svg role="img" viewBox="0 0 24 24" className="mr-2 h-5 w-5">
                        <path
                        fill="currentColor"
                        d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.3 1.63-4.5 1.63-5.52 0-10-4.48-10-10s4.48-10 10-10c3.04 0 5.25 1.22 6.84 2.72l-2.73 2.73c-.95-.9-2.17-1.48-4.11-1.48-3.41 0-6.18 2.8-6.18 6.19s2.77 6.19 6.18 6.19c3.96 0 5.79-2.6 6.12-3.92h-6.12v.01Z"
                        ></path>
                    </svg>
                    Continue with Google
                </Button>

                <div className="p-3 rounded-lg border bg-background/50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src="https://picsum.photos/seed/user-1/36/36" alt="User" data-ai-hint="profile avatar" />
                                <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium text-sm">rajesh.kumar@test.com</p>
                                <p className="text-xs text-muted-foreground">Signed in</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        </Button>
                    </div>
                </div>

            </div>
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                    Or
                    </span>
                </div>
            </div>

            <Link href="/create-account" passHref>
              <Button variant="secondary" className="w-full h-11 text-base">
                Create Account
              </Button>
            </Link>
        </div>

        <p className="px-8 text-center text-sm text-muted-foreground mt-6">
            By continuing, you agree to our{" "}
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

      </div>
    </main>
  );
}