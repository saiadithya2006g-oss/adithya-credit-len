
export type User = {
  uid: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  dateOfBirth?: string; // Can be optional
  createdAt: string;
  profileAvatar: string;
  age?: number;
  occupation?: string;
  annualIncome?: number;
  region?: 'rural' | 'semi-urban' | 'urban';
};

export type Beneficiary = {
  beneficiaryId: string;
  userId: string;
  businessType: string;
  businessName:string;
  yearsInBusiness: number;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
};

export type CreditScore = {
  scoreId: string;
  compositeScore: number;
  repaymentScore: number;
  incomeScore: number;
  loanUtilizationScore: number;
  riskBand: "low_risk_high_need" | "low_risk_low_need" | "high_risk_high_need" | "high_risk_low_need";
  scoreDate: string;
};

export type Loan = {
  loanId: string;
  loanAmount: number;
  disbursementDate: string;
  loanTenure: number;
  repaymentStatus: "active" | "closed" | "overdue" | "on-time";
  emiAmount: number;
  emiPaid: number;
  emiPending: number;
};

export type ScoreHistory = {
  month: string;
  score: number;
};

export type MonthlyBill = {
    year: number;
    month: number;
    electricity: { amount: number; status: 'on-time' | 'late' | 'missed'; delayDays: number };
    water: { amount: number; status: 'on-time' | 'late' | 'missed'; delayDays: number };
    mobile: { amount: number; status: 'on-time' | 'late' | 'missed'; delayDays: number };
};

export type Bill = {
  billId: string;
  type: "Electricity" | "Water" | "Internet" | "Loan EMI" | "Mobile Recharge";
  amount: number;
  dueDate: string;
  status: "paid" | "due" | "overdue";
};


export type TestUser = {
  user: User;
  beneficiary: Beneficiary;
  creditScore: CreditScore;
  loans: Loan[];
  scoreHistory: ScoreHistory[];
  bills: Bill[];
  monthlyBills?: MonthlyBill[];
};
