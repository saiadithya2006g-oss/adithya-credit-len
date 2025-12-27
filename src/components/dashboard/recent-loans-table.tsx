import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Loan } from "@/lib/definitions";
import { cn } from "@/lib/utils";

type RecentLoansTableProps = {
  loans: Loan[];
};

const statusVariantMap: Record<Loan['repaymentStatus'], "default" | "secondary" | "destructive" | "outline"> = {
    'on-time': 'default',
    'closed': 'secondary',
    'overdue': 'destructive',
    'active': 'outline'
};
const statusColorMap: Record<Loan['repaymentStatus'], string> = {
    'on-time': 'bg-green-500',
    'closed': 'bg-gray-500',
    'overdue': 'bg-red-500',
    'active': 'bg-blue-500'
}


export function RecentLoansTable({ loans }: RecentLoansTableProps) {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  
  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-IN", {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });

  return (
    <Card className="animate-slide-in-from-bottom [animation-delay:500ms] transition-all duration-500">
        <CardHeader>
            <CardTitle>Recent Loan History</CardTitle>
            <CardDescription>A summary of recent and ongoing loans.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="rounded-md border">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Loan ID</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Disbursement Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">EMI Paid</TableHead>
                    <TableHead className="text-right">EMI Pending</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loans.map((loan) => (
                    <TableRow key={loan.loanId}>
                        <TableCell className="font-medium">{loan.loanId}</TableCell>
                        <TableCell className="text-right">{formatCurrency(loan.loanAmount)}</TableCell>
                        <TableCell>{formatDate(loan.disbursementDate)}</TableCell>
                        <TableCell>
                            <Badge variant={statusVariantMap[loan.repaymentStatus]} className="capitalize">
                               <div className={cn("w-2 h-2 rounded-full mr-2", statusColorMap[loan.repaymentStatus])}></div>
                               {loan.repaymentStatus.replace('-', ' ')}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">{loan.emiPaid}/{loan.loanTenure}</TableCell>
                        <TableCell className="text-right">{loan.emiPending}/{loan.loanTenure}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>
        </CardContent>
    </Card>
  );
}
