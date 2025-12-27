
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { User, Beneficiary } from "@/lib/definitions";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const profileSchema = z.object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().email(),
    phoneNumber: z.string().min(10, "Phone number is required"),
    businessType: z.string().min(1, "Business type is required"),
    businessName: z.string().min(1, "Business name is required"),
    yearsInBusiness: z.coerce.number().min(0),
    streetAddress: z.string().min(1, "Street address is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    postalCode: z.string().min(1, "Postal code is required"),
    bankName: z.string().min(1, "Bank name is required"),
    accountNumber: z.string().min(1, "Account number is required"),
    ifscCode: z.string().min(1, "IFSC code is required"),
    accountHolderName: z.string().min(1, "Account holder name is required"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

type ProfileFormProps = {
    user: User;
    beneficiary: Beneficiary & {
        bankDetails?: any;
    }
}

export function ProfileForm({ user, beneficiary }: ProfileFormProps) {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            fullName: user.fullName || "",
            email: user.email || "",
            phoneNumber: user.phoneNumber || "",
            businessType: beneficiary.businessType || "",
            businessName: beneficiary.businessName || "",
            yearsInBusiness: beneficiary.yearsInBusiness || 0,
            streetAddress: beneficiary.address.street || "",
            city: beneficiary.address.city || "",
            state: beneficiary.address.state || "",
            postalCode: beneficiary.address.postalCode || "",
            bankName: beneficiary.bankDetails?.bankName || "State Bank of India",
            accountNumber: beneficiary.bankDetails?.accountNumber || "****1234",
            ifscCode: beneficiary.bankDetails?.ifscCode || "SBIN0001234",
            accountHolderName: beneficiary.bankDetails?.accountHolderName || user.fullName,
        }
    });

    function onSubmit(data: ProfileFormValues) {
        setIsLoading(true);
        console.log(data);
        setTimeout(() => {
            setIsLoading(false);
            toast({
                title: "Profile Updated",
                description: "Your information has been successfully saved.",
            })
        }, 1500);
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                 <Card>
                    <CardHeader>
                        <CardTitle>Edit Profile</CardTitle>
                        <CardDescription>Update your personal and business details.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        {/* Personal Information */}
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Personal Information</h3>
                             <div className="grid md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="fullName" render={({ field }) => (
                                    <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                 <FormField control={form.control} name="email" render={({ field }) => (
                                    <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} readOnly className="bg-muted/50" /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                                    <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                            </div>
                        </div>

                        {/* Business Details */}
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Business Details</h3>
                             <div className="grid md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="businessType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Business Type</FormLabel>
                                            <Select
                                                value={field.value || ""}
                                                onValueChange={field.onChange}
                                            >
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select your business type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="small_retail">Small Retail</SelectItem>
                                                    <SelectItem value="tailoring_services">Tailoring Services</SelectItem>
                                                    <SelectItem value="vegetable_vendor">Vegetable Vendor</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField control={form.control} name="businessName" render={({ field }) => (
                                    <FormItem><FormLabel>Business Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                 <FormField control={form.control} name="yearsInBusiness" render={({ field }) => (
                                    <FormItem><FormLabel>Years in Business</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                            </div>
                        </div>
                        
                         {/* Address Information */}
                        <div className="space-y-4">
                            <h3 className="font-semibold text-lg">Address Information</h3>
                             <div className="grid md:grid-cols-2 gap-4">
                                 <FormField control={form.control} name="streetAddress" render={({ field }) => (
                                    <FormItem className="md:col-span-2"><FormLabel>Street Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="city" render={({ field }) => (
                                    <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="state" render={({ field }) => (
                                    <FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="postalCode" render={({ field }) => (
                                    <FormItem><FormLabel>Postal Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                            </div>
                        </div>

                    </CardContent>
                    <CardFooter className="justify-end space-x-2">
                        <Button variant="ghost">Cancel</Button>
                        <Button type="submit" disabled={isLoading}>
                             {isLoading && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            Save Changes
                        </Button>
                    </CardFooter>
                 </Card>
            </form>
        </Form>
    )
}
