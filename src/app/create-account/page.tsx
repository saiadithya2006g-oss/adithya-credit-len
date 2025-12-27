
'use client';
import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";
import type { TestUser } from "@/lib/definitions";

// It's best practice to define the schema outside of the component
// to prevent it from being recreated on every render.
const createAccountSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    dob: z.date({
        required_error: "Date of birth is required.",
    }).refine((date) => {
        const eighteenYearsAgo = new Date();
        eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);
        return date <= eighteenYearsAgo;
    }, { message: "You must be at least 18 years old." }),
    email: z.string().email("Please enter a valid email address"),
    phoneNumber: z.string().min(10, "Please enter a valid 10-digit phone number"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
});

export default function CreateAccountPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [showPassword, setShowPassword] = React.useState(false);

    type CreateAccountFormValues = z.infer<typeof createAccountSchema>;

    const form = useForm<CreateAccountFormValues>({
        resolver: zodResolver(createAccountSchema),
        defaultValues: {
          firstName: "",
          lastName: "",
          email: "",
          phoneNumber: "",
          password: "",
        },
    });

    function onSubmit(values: CreateAccountFormValues) {
        setIsLoading(true);
        
        // In a real app, this would be an API call to your backend.
        // For this demo, we'll store the new user in localStorage.
        const newUser: TestUser = {
            user: {
                uid: `user_${Math.random().toString(36).substr(2, 9)}`,
                email: values.email,
                fullName: `${values.firstName} ${values.lastName}`,
                phoneNumber: values.phoneNumber,
                dateOfBirth: values.dob.toISOString(),
                createdAt: new Date().toISOString(),
                profileAvatar: String(Math.floor(Math.random() * 10) + 1), // Random avatar seed
            },
            beneficiary: {
                beneficiaryId: `NBCFDC-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
                userId: '', // will be set to user.uid
                businessType: 'not_set',
                businessName: 'N/A',
                yearsInBusiness: 0,
                address: { street: '', city: '', state: '', postalCode: '', country: 'India' },
            },
            creditScore: { // Default empty state for new users
                scoreId: `SCORE-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
                compositeScore: 0,
                repaymentScore: 0,
                incomeScore: 0,
                loanUtilizationScore: 0,
                riskBand: 'high_risk_low_need',
                scoreDate: new Date().toISOString(),
            },
            loans: [],
            scoreHistory: [],
            bills: [],
        };
        newUser.beneficiary.userId = newUser.user.uid;

        // Simulate API call
        setTimeout(() => {
            // Retrieve existing users from localStorage or initialize if not present
            const existingUsers = JSON.parse(localStorage.getItem('testUsers') || '[]');
            
            // Check if user already exists
            if (existingUsers.some((u: TestUser) => u.user.email === values.email)) {
                 toast({
                    variant: "destructive",
                    title: "Account Creation Failed",
                    description: "An account with this email already exists.",
                });
                setIsLoading(false);
                return;
            }
            
            // Add the new user
            const updatedUsers = [...existingUsers, newUser];
            localStorage.setItem('testUsers', JSON.stringify(updatedUsers));

             // Store the new user's password separately (demo purpose only)
            const credentials = JSON.parse(localStorage.getItem('userCredentials') || '{}');
            credentials[values.email] = values.password;
            localStorage.setItem('userCredentials', JSON.stringify(credentials));


            toast({
                title: "Account Created!",
                description: `Welcome, ${values.firstName}! You can now sign in.`,
            });
            router.push('/');
            setIsLoading(false);
        }, 1500);
    }


    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-white to-blue-50 p-4">
             <div className="w-full max-w-md animate-fade-in-up">
                <div className="flex flex-col items-center space-y-4 text-center mb-6">
                    <Logo />
                    <h1 className="text-2xl font-semibold tracking-tight text-primary">
                        Create your Account
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Fill in the details below to get started.
                    </p>
                </div>

                <div className="p-6 space-y-4 bg-card/80 backdrop-blur-sm border rounded-lg shadow-lg">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>First Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Rajesh" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="lastName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Last Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Kumar" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            
                            <FormField
                                control={form.control}
                                name="dob"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                    <FormLabel>Date of Birth</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full pl-3 text-left font-normal",
                                                !field.value && "text-muted-foreground"
                                            )}
                                            >
                                            {field.value ? (
                                                format(field.value, "PPPP")
                                            ) : (
                                                <span>Pick a date</span>
                                            )}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                        </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            disabled={(date) =>
                                                date > new Date() || date < new Date("1900-01-01")
                                            }
                                            initialFocus
                                        />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-primary">Email</FormLabel>
                                        <FormControl>
                                            <Input type="email" placeholder="rajesh.k@example.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="phoneNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-primary">Phone Number</FormLabel>
                                        <FormControl>
                                            <Input type="tel" placeholder="+91 98765 43210" {...field} />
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
                                        <FormLabel className="text-primary">Password</FormLabel>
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
                                {isLoading ? 'Creating Account...' : 'Create Account'}
                            </Button>
                        </form>
                    </Form>
                </div>
                 <div className="mt-6 text-center text-sm">
                    <Link href="/" className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Sign In
                    </Link>
                </div>
            </div>
        </main>
    );
}
