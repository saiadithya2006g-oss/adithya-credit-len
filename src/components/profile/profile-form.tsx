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
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const profileSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email(),
  dateOfBirth: z.date({
    required_error: "A date of birth is required.",
  }),
  phoneNumber: z.string().min(1, "Phone number is required"),
  businessName: z.string().min(1, "Business name is required"),
  businessType: z.string().min(1, "Business type is required"),
  yearsInBusiness: z.coerce.number().min(0, "Years in business must be a positive number"),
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
      dateOfBirth: userData.user.dateOfBirth ? new Date(userData.user.dateOfBirth) : new Date(),
      phoneNumber: userData.user.phoneNumber,
      businessName: userData.beneficiary.businessName,
      businessType: userData.beneficiary.businessType,
      yearsInBusiness: userData.beneficiary.yearsInBusiness,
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
            dateOfBirth: data.dateOfBirth.toISOString().split('T')[0],
        },
        beneficiary: {
            ...userData.beneficiary,
            businessName: data.businessName,
            businessType: data.businessType,
            yearsInBusiness: data.yearsInBusiness,
        }
    };
    
    if (userIndex > -1) {
        existingUsers[userIndex] = updatedUser;
    } else {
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
        <div className="space-y-6">
            <h3 className="text-lg font-semibold">Personal Information</h3>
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
                <div className="grid grid-cols-2 gap-4">
                 <FormField
                    control={form.control}
                    name="dateOfBirth"
                    render={({ field }) => (
                        <FormItem className="flex flex-col">
                        <FormLabel>Date of birth</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full pl-3 text-left font-normal h-auto",
                                    !field.value && "text-muted-foreground"
                                )}
                                >
                                {field.value ? (
                                    <div className="flex items-center gap-4 p-2">
                                        <div className="text-center">
                                            <div className="text-xs text-muted-foreground">{format(field.value, "EEE")}</div>
                                            <div className="text-2xl font-bold">{format(field.value, "dd")}</div>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm">{format(field.value, "MMMM")}</span>
                                            <span className="text-xs text-muted-foreground">{format(field.value, "yyyy")}</span>
                                        </div>
                                    </div>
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
                                captionLayout="dropdown-buttons"
                                fromYear={new Date().getFullYear() - 40}
                                toYear={new Date().getFullYear()}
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
                </div>
            </div>
        </div>
        
        <hr className="my-6"/>

        <div className="space-y-6">
            <h3 className="text-lg font-semibold">Business Details</h3>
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
            </div>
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

        <Button type="submit" className="w-full md:w-auto">Save Changes</Button>
      </form>
    </Form>
  );
}
