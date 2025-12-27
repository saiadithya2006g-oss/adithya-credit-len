'use client';
import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from 'next/navigation';

import { Button } from "@/components/ui/button";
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
import type { TestUser } from "@/lib/definitions";

const createAccountSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email address"),
    phoneNumber: z.string().min(10, "Please enter a valid 10-digit phone number"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
});

type CreateAccountFormValues = z.infer<typeof createAccountSchema>;

export function CreateAccountForm() {
    const router = useRouter();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [showPassword, setShowPassword] = React.useState(false);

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
        
        const newUser: TestUser = {
            user: {
                uid: `user_${Math.random().toString(36).substr(2, 9)}`,
                email: values.email,
                fullName: `${values.firstName} ${values.lastName}`,
                phoneNumber: values.phoneNumber,
                createdAt: new Date().toISOString(),
                profileAvatar: String(Math.floor(Math.random() * 10) + 1),
            },
            beneficiary: {
                beneficiaryId: `NBCFDC-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
                userId: '', 
                businessType: 'not_set',
                businessName: 'N/A',
                yearsInBusiness: 0,
                address: { street: '', city: '', state: '', postalCode: '', country: 'India' },
            },
            creditScore: { 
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

        setTimeout(() => {
            const existingUsers = JSON.parse(localStorage.getItem('testUsers') || '[]');
            
            if (existingUsers.some((u: TestUser) => u.user.email === values.email)) {
                 toast({
                    variant: "destructive",
                    title: "Account Creation Failed",
                    description: "An account with this email already exists.",
                });
                setIsLoading(false);
                return;
            }
            
            const updatedUsers = [...existingUsers, newUser];
            localStorage.setItem('testUsers', JSON.stringify(updatedUsers));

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
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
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
                            <FormLabel>Phone Number</FormLabel>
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
                            <FormLabel>Password</FormLabel>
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
    );
}