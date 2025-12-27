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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import type { TestUser } from "@/lib/definitions";
import { useRouter } from 'next/navigation';
import { parse, isFuture, isExists, subYears, format } from "date-fns";

const profileSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email(),
  phoneNumber: z.string().min(1, "Phone number is required"),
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
      const fortyYearsAgo = subYears(new Date(), 40);
      return parsedDate >= fortyYearsAgo;
  }, "You must be within the last 40 years."),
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
      phoneNumber: userData.user.phoneNumber,
      dateOfBirth: userData.user.dateOfBirth ? format(new Date(userData.user.dateOfBirth), "dd/MM/yyyy") : "",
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

    const parsedDate = parse(data.dateOfBirth, 'dd/MM/yyyy', new Date());

    const existingUsers: TestUser[] = JSON.parse(localStorage.getItem('testUsers') || '[]');
    const userIndex = existingUsers.findIndex(u => u.user.email === userData.user.email);
    
    const updatedUser: TestUser = {
        ...userData,
        user: {
            ...userData.user,
            fullName: data.fullName,
            phoneNumber: data.phoneNumber,
            dateOfBirth: parsedDate.toISOString().split('T')[0],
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

    // This handles the backspace behavior
    const prevValue = field.value;
    if (formattedValue.length < prevValue.length && (prevValue.endsWith('/') || prevValue.endsWith(' '))) {
      // If backspacing from a slash, remove the slash and the preceding number
      field.onChange(formattedValue.slice(0, -1));
    } else {
      field.onChange(formattedValue);
    }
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
