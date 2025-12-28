
'use client';
import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from 'next/navigation';
import { parse, isFuture, isExists, subYears } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { addTestUser, getTestUser } from "@/lib/data";

const createAccountSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email address"),
    phoneNumber: z.string().min(10, "Please enter a valid 10-digit phone number"),
    dateOfBirth: z.string().refine((dob) => {
        const parsedDate = parse(dob, 'dd/MM/yyyy', new Date());
        return !isNaN(parsedDate.getTime());
    }, "Please use the format DD/MM/YYYY.").refine((dob) => {
        const [day, month, year] = dob.split('/').map(Number);
        return isExists(year, month - 1, day);
    }, "Please enter a valid date.").refine((dob) => {
        const parsedDate = parse(dob, 'dd/MM/yyyy', new Date());
        return !isFuture(parsedDate);
    }, "Date of birth cannot be in the future.").refine((dob) => {
        const parsedDate = parse(dob, 'dd/MM/yyyy', new Date());
        const eightyYearsAgo = subYears(new Date(), 80);
        return parsedDate >= eightyYearsAgo;
    }, "Please enter a valid birth year."),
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
          dateOfBirth: "",
          password: "",
        },
    });

    function onSubmit(values: CreateAccountFormValues) {
        setIsLoading(true);
        
        const parsedDate = parse(values.dateOfBirth, 'dd/MM/yyyy', new Date());
        
        const userExists = localStorage.getItem(`user_exists_${values.email}`);

        setTimeout(() => {
            if (userExists) {
                 toast({
                    variant: "destructive",
                    title: "Account Creation Failed",
                    description: "An account with this email already exists.",
                });
                setIsLoading(false);
                return;
            }
            
            const credentials = JSON.parse(localStorage.getItem('userCredentials') || '{}');
            credentials[values.email] = values.password;
            localStorage.setItem('userCredentials', JSON.stringify(credentials));

            addTestUser({
                email: values.email,
                fullName: `${values.firstName} ${values.lastName}`,
                dateOfBirth: parsedDate.toISOString(),
                uid: `user_${Math.random().toString(36).substr(2, 9)}`,
                createdAt: new Date().toISOString(),
                profileAvatar: String(Math.floor(Math.random() * 10) + 1),
            });

            toast({
                title: "Account Created!",
                description: `Welcome, ${values.firstName}! You can now sign in.`,
            });
            router.push('/');
            setIsLoading(false);
        }, 1500);
    }
    
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>, field: { onChange: (value: string) => void, value: string }) => {
        let value = e.target.value.replace(/[^0-9]/g, '');
        let formattedValue = '';

        if (value.length > 0) {
        formattedValue = value.substring(0, 2);
        }
        if (value.length > 2) {
        formattedValue += '/' + value.substring(2, 4);
        }
        if (value.length > 4) {
        formattedValue += '/' + value.substring(4, 8);
        }

        const prevValue = field.value;
        if (formattedValue.length < prevValue.length && (prevValue.endsWith('/') || prevValue.endsWith(' '))) {
        field.onChange(formattedValue.slice(0, -1));
        } else {
        field.onChange(formattedValue);
        }
  };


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
                  name="dateOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Birth</FormLabel>
                      <FormControl>
                        <Input 
                            placeholder="DD/MM/YYYY" 
                            {...field}
                            onChange={(e) => handleDateChange(e, field)}
                            maxLength={10}
                         />
                      </FormControl>
                       <FormDescription>
                        Please enter your date of birth in DD/MM/YYYY format.
                      </FormDescription>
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
