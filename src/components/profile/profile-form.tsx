
'use client';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { useRouter } from 'next/navigation';

const profileSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email(),
  phoneNumber: z.string().min(1, "Phone number is required"),
  businessName: z.string().min(1, "Business name is required"),
  businessType: z.string().min(1, "Business type is required"),
  yearsInBusiness: z.coerce.number().min(0, "Years in business must be a positive number"),
  street: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  postalCode: z.string().min(1, "Postal code is required"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function ProfileForm({ userData }: { userData: TestUser }) {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: userData.user.fullName,
      email: userData.user.email,
      phoneNumber: userData.user.phoneNumber,
      businessName: userData.beneficiary.businessName,
      businessType: userData.beneficiary.businessType,
      yearsInBusiness: userData.beneficiary.yearsInBusiness,
      street: userData.beneficiary.address.street,
      city: userData.beneficiary.address.city,
      state: userData.beneficiary.address.state,
      postalCode: userData.beneficiary.address.postalCode,
    },
  });

  const onSubmit = (data: ProfileFormValues) => {
    toast({
        title: "Profile Updated",
        description: "Your information has been successfully saved.",
    });

    const existingUsers: TestUser[] = JSON.parse(localStorage.getItem('testUsers') || '[]');
    const userIndex = existingUsers.findIndex(u => u.user.email === userData.user.email);
    
    const updatedUser: TestUser = {
        ...userData,
        user: {
            ...userData.user,
            fullName: data.fullName,
            phoneNumber: data.phoneNumber,
        },
        beneficiary: {
            ...userData.beneficiary,
            businessName: data.businessName,
            businessType: data.businessType,
            yearsInBusiness: data.yearsInBusiness,
            address: {
                ...userData.beneficiary.address,
                street: data.street,
                city: data.city,
                state: data.state,
                postalCode: data.postalCode,
            }
        }
    };
    
    if (userIndex > -1) {
        existingUsers[userIndex] = updatedUser;
    } else {
        // This case is for default users that are not in localStorage yet
        const defaultUsers = JSON.parse(localStorage.getItem('testUsers') || '[]');
        defaultUsers.push(updatedUser);
        localStorage.setItem('testUsers', JSON.stringify(defaultUsers));
    }
    
    localStorage.setItem('testUsers', JSON.stringify(existingUsers));

    router.refresh();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your full name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                        <Input placeholder="Your email address" {...field} disabled />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
        </div>

        <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                    <Input placeholder="Your phone number" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />
        
        <hr className="my-6"/>

        <h3 className="text-lg font-medium">Business Information</h3>
        <div className="space-y-6">
            <FormField
                control={form.control}
                name="businessName"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Business Name</FormLabel>
                    <FormControl>
                        <Input placeholder="Your business name" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="businessType"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Business Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select business type" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="small_retail">Small Retail</SelectItem>
                                    <SelectItem value="tailoring_services">Tailoring Services</SelectItem>
                                    <SelectItem value="vegetable_vendor">Vegetable Vendor</SelectItem>
                                    <SelectItem value="food_stall">Food Stall</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="yearsInBusiness"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Years in Business</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 5" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>

        <hr className="my-6"/>

        <h3 className="text-lg font-medium">Address</h3>
        <div className="space-y-6">
             <FormField
                control={form.control}
                name="street"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Street Address</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., 45 Market Road" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>City</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Delhi" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>State</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., DL" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="postalCode"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Postal Code</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., 110092" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>

        <Button type="submit" className="w-full md:w-auto">Save Changes</Button>
      </form>
    </Form>
  );
}

