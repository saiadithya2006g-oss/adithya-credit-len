
'use client';
import * as React from "react";
import dynamic from 'next/dynamic';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { getTestUser, testUsers, addTestUser } from "@/lib/data";
import { useAuth } from "@/firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import type { TestUser } from "@/lib/definitions";
import { Skeleton } from "@/components/ui/skeleton";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const auth = useAuth();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleGoogleSignIn = async () => {
    if (!auth) {
        toast({
            variant: "destructive",
            title: "Authentication Error",
            description: "Firebase Auth is not initialized. Please try again later.",
        });
        return;
    }
    const provider = new GoogleAuthProvider();
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        if (user && user.email) {
            let testUserData = getTestUser(user.email);

            if (!testUserData) {
                const newUser: TestUser = {
                    user: {
                        uid: user.uid,
                        email: user.email,
                        fullName: user.displayName || "New User",
                        phoneNumber: user.phoneNumber || "",
                        createdAt: new Date().toISOString(),
                        profileAvatar: user.photoURL || String(Math.floor(Math.random() * 10) + 1),
                    },
                    beneficiary: {
                        beneficiaryId: `NBCFDC-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
                        userId: user.uid,
                        businessType: 'not_set',
                        businessName: 'N/A',
                        yearsInBusiness: 0,
                        address: { street: '', city: '', state: '', postalCode: '', country: 'India' },
                    },
                    creditScore: {
                        scoreId: `SCORE-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
                        compositeScore: 300,
                        repaymentScore: 0,
                        incomeScore: 0,
                        loanUtilizationScore: 0,
                        riskBand: 'high_risk_low_need',
                        scoreDate: new Date().toISOString(),
                    },
                    loans: [],
                    scoreHistory: [{ month: new Date().toLocaleString('default', { month: 'short', year: 'numeric' }), score: 300 }],
                    bills: [],
                };
                
                addTestUser(newUser);
            }
            
            localStorage.setItem("loggedInUser", user.email);
            toast({
                title: "Sign In Successful",
                description: `Welcome, ${user.displayName || user.email}!`,
            });
            router.push('/dashboard');
        }
    } catch (error: any) {
        console.error("Google Sign-In Error:", error);
        let description = "Could not sign in with Google. Please try again.";
        if (error.code === 'auth/operation-not-allowed') {
            description = "Google Sign-In is not enabled for this project. Please contact support.";
        }
        toast({
            variant: "destructive",
            title: "Google Sign-In Failed",
            description: description,
        });
    }
  }

  function onSubmit(values: LoginFormValues) {
    setIsLoading(true);
    
    // Default passwords for the new set of users
    const credentials: Record<string, string> = {
        "ravi.kumar@test.com": "password123",
        "sita.devi@test.com": "password123",
        "ramesh.naik@test.com": "password123",
        "anil.sharma@test.com": "password123",
        "lakshmi.bai@test.com": "password123",
        "sar.khan@test.com": "password123",
    };

    const dynamicCredentials = JSON.parse(localStorage.getItem('userCredentials') || '{}');
    const allCredentials = { ...credentials, ...dynamicCredentials };
    
    const userExists = getTestUser(values.email);
    const expectedPassword = allCredentials[values.email];

    setTimeout(() => {
      if (userExists && values.password === expectedPassword) {
        toast({
          title: "Sign In Successful",
          description: "Welcome back!",
        });
        localStorage.setItem("loggedInUser", values.email);
        router.push('/dashboard');
      } else {
        toast({
          variant: "destructive",
          title: "Sign In Failed",
          description: "Invalid email or password. Please try again.",
        });
        form.setError("password", {type: "manual", message: "Invalid email or password"});
      }
      setIsLoading(false);
    }, 1000);
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="name@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                 <div className="flex items-center justify-between">
                    <FormLabel>Password</FormLabel>
                    <Link href="/forgot-password"
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        Forgot password?
                    </Link>
                </div>
                <div className="relative">
                  <FormControl>
                    <Input type={showPassword ? "text" : "password"} placeholder="********" {...field} />
                  </FormControl>
                  <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </form>
      </Form>

      <div className="relative">
          <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
              Or continue with
              </span>
          </div>
      </div>
      
      <div className="space-y-4">
          <Button variant="outline" className="w-full h-12 text-base" onClick={handleGoogleSignIn}>
               <svg role="img" viewBox="0 0 24 24" className="mr-2 h-5 w-5">
                  <path
                  fill="currentColor"
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.3 1.63-4.5 1.63-5.52 0-10-4.48-10-10s4.48-10 10-10c3.04 0 5.25 1.22 6.84 2.72l-2.73 2.73c-.95-.9-2.17-1.48-4.11-1.48-3.41 0-6.18 2.8-6.18 6.19s2.77 6.19 6.18 6.19c3.96 0 5.79-2.6 6.12-3.92h-6.12v.01Z"
                  ></path>
              </svg>
              Google
          </Button>
      </div>
    </>
  );
};


const DynamicLoginForm = dynamic(() => Promise.resolve(LoginForm), {
    ssr: false,
    loading: () => (
        <div className="space-y-4">
            <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full" />
            </div>
            <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full" />
            </div>
            <Skeleton className="h-10 w-full" />
            <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                    Or continue with
                    </span>
                </div>
            </div>
             <Skeleton className="h-12 w-full" />
        </div>
    )
});


export default function Home() {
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

        <div className="p-6 space-y-4 bg-card/80 backdrop-blur-sm border rounded-lg shadow-lg mt-6">
            <DynamicLoginForm />
        </div>

        <div className="mt-4 text-center text-sm">
          Don't have an account?{" "}
          <Link href="/create-account" className="font-semibold text-primary hover:underline">
            Create one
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
