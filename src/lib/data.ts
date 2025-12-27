
import type { TestUser } from './definitions';

export let testUsers: TestUser[] = [
  {
    user: {
      uid: "user_001",
      email: "rajesh.kumar@test.com",
      fullName: "Rajesh Kumar",
      phoneNumber: "+91-9876543210",
      createdAt: "2023-06-15T10:30:00Z",
      profileAvatar: "1",
    },
    beneficiary: {
      beneficiaryId: "NBCFDC-2025-001",
      userId: "user_001",
      businessType: "small_retail",
      businessName: "Kumar's General Store",
      yearsInBusiness: 6,
      address: {
        street: "45 Market Road, Laxmi Nagar",
        city: "Delhi",
        state: "DL",
        postalCode: "110092",
        country: "India",
      },
    },
    creditScore: {
      scoreId: "SCORE-2025-001",
      compositeScore: 742,
      repaymentScore: 85,
      incomeScore: 72,
      loanUtilizationScore: 65,
      riskBand: "low_risk_high_need",
      scoreDate: "2025-12-20T00:00:00Z",
    },
    loans: [
      {
        loanId: "LOAN-2024-001",
        loanAmount: 100000,
        disbursementDate: "2024-01-15",
        loanTenure: 24,
        repaymentStatus: "on-time",
        emiAmount: 4500,
        emiPaid: 12,
        emiPending: 12,
      },
      {
        loanId: "LOAN-2023-001",
        loanAmount: 75000,
        disbursementDate: "2023-03-10",
        loanTenure: 18,
        repaymentStatus: "closed",
        emiAmount: 4200,
        emiPaid: 18,
        emiPending: 0,
      },
    ],
    scoreHistory: [
      { month: "Aug 2024", score: 710 },
      { month: "Sep 2024", score: 718 },
      { month: "Oct 2024", score: 725 },
      { month: "Nov 2024", score: 735 },
      { month: "Dec 2024", score: 742 },
    ],
    bills: [
        { billId: 'BILL-001', type: 'Electricity', amount: 1250, dueDate: '2025-07-25', status: 'due' },
        { billId: 'BILL-002', type: 'Water', amount: 450, dueDate: '2025-07-28', status: 'due' },
        { billId: 'BILL-003', type: 'Loan EMI', amount: 4500, dueDate: '2025-08-01', status: 'due' },
        { billId: 'BILL-004', type: 'Internet', amount: 799, dueDate: '2025-07-20', status: 'paid' },
    ]
  },
  {
    user: {
      uid: "user_002",
      email: "priya.sharma@test.com",
      fullName: "Priya Sharma",
      phoneNumber: "+91-8765432109",
      createdAt: "2023-08-20T14:45:00Z",
      profileAvatar: "2",
    },
    beneficiary: {
      beneficiaryId: "NBCFDC-2025-002",
      userId: "user_002",
      businessType: "tailoring_services",
      businessName: "Sharma's Tailoring Studio",
      yearsInBusiness: 4,
      address: {
        street: "12 Fashion Lane, Connaught Place",
        city: "New Delhi",
        state: "DL",
        postalCode: "110001",
        country: "India",
      },
    },
    creditScore: {
      scoreId: "SCORE-2025-002",
      compositeScore: 588,
      repaymentScore: 65,
      incomeScore: 58,
      loanUtilizationScore: 72,
      riskBand: "high_risk_high_need",
      scoreDate: "2025-12-20T00:00:00Z",
    },
    loans: [
      {
        loanId: "LOAN-2024-005",
        loanAmount: 50000,
        disbursementDate: "2024-09-01",
        loanTenure: 12,
        repaymentStatus: "overdue",
        emiAmount: 4400,
        emiPaid: 2,
        emiPending: 10,
      },
    ],
    scoreHistory: [
      { month: "Aug 2024", score: 620 },
      { month: "Sep 2024", score: 615 },
      { month: "Oct 2024", score: 600 },
      { month: "Nov 2024", score: 595 },
      { month: "Dec 2024", score: 588 },
    ],
    bills: [
        { billId: 'BILL-005', type: 'Loan EMI', amount: 4400, dueDate: '2025-07-05', status: 'overdue' },
        { billId: 'BILL-006', type: 'Electricity', amount: 980, dueDate: '2025-07-22', status: 'due' },
        { billId: 'BILL-007', type: 'Mobile Recharge', amount: 599, dueDate: '2025-07-15', status: 'paid' },
    ]
  },
  {
    user: {
      uid: "user_003",
      email: "amit.patel@test.com",
      fullName: "Amit Patel",
      phoneNumber: "+91-7654321098",
      createdAt: "2024-02-10T09:15:00Z",
      profileAvatar: "3",
    },
    beneficiary: {
      beneficiaryId: "NBCFDC-2025-003",
      userId: "user_003",
      businessType: "vegetable_vendor",
      businessName: "Patel's Fresh Vegetables",
      yearsInBusiness: 2,
      address: {
        street: "89 Farm Market, Azadpur",
        city: "Delhi",
        state: "DL",
        postalCode: "110033",
        country: "India",
      },
    },
    creditScore: {
      scoreId: "SCORE-2025-003",
      compositeScore: 805,
      repaymentScore: 95,
      incomeScore: 88,
      loanUtilizationScore: 80,
      riskBand: "low_risk_high_need",
      scoreDate: "2025-12-20T00:00:00Z",
    },
    loans: [
      {
        loanId: "LOAN-2024-010",
        loanAmount: 120000,
        disbursementDate: "2024-06-01",
        loanTenure: 18,
        repaymentStatus: "on-time",
        emiAmount: 6700,
        emiPaid: 7,
        emiPending: 11,
      },
    ],
    scoreHistory: [
      { month: "Aug 2024", score: 775 },
      { month: "Sep 2024", score: 785 },
      { month: "Oct 2024", score: 792 },
      { month: "Nov 2024", score: 800 },
      { month: "Dec 2024", score: 805 },
    ],
    bills: [
        { billId: 'BILL-008', type: 'Loan EMI', amount: 6700, dueDate: '2025-08-01', status: 'due' },
        { billId: 'BILL-009', type: 'Water', amount: 350, dueDate: '2025-07-28', status: 'paid' },
    ]
  },
  {
    user: {
      uid: "user_004",
      email: "sar@example.com",
      fullName: "Sar Khan",
      phoneNumber: "+91-7654321099",
      createdAt: "2024-01-01T09:15:00Z",
      profileAvatar: "4",
    },
    beneficiary: {
      beneficiaryId: "NBCFDC-2025-004",
      userId: "user_004",
      businessType: "vegetable_vendor",
      businessName: "Sar's Fresh Vegetables",
      yearsInBusiness: 3,
      address: {
        street: "90 Farm Market, Azadpur",
        city: "Delhi",
        state: "DL",
        postalCode: "110033",
        country: "India",
      },
    },
    creditScore: {
      scoreId: "SCORE-2025-004",
      compositeScore: 680,
      repaymentScore: 70,
      incomeScore: 80,
      loanUtilizationScore: 75,
      riskBand: "low_risk_low_need",
      scoreDate: "2025-12-20T00:00:00Z",
    },
    loans: [],
    scoreHistory: [
        { month: "Aug 2024", score: 650 },
        { month: "Sep 2024", score: 660 },
        { month: "Oct 2024", score: 665 },
        { month: "Nov 2024", score: 675 },
        { month: "Dec 2024", score: 680 },
    ],
    bills: [
        { billId: 'BILL-010', type: 'Electricity', amount: 800, dueDate: '2025-07-24', status: 'due' },
    ]
  }
];

export const getTestUser = (email: string): TestUser | undefined => {
    if (typeof window !== 'undefined') {
        const storedUsersRaw = localStorage.getItem('testUsers');
        const localUsers = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];
        const allUsers = [...testUsers, ...localUsers];
        const user = allUsers.find(u => u.user.email === email);
        if (user) {
            // Ensure bills array exists
            if (!user.bills) {
                user.bills = [];
            }
            return user;
        }
    } else {
        // Server-side or during build, only use the hardcoded list
        const user = testUsers.find(u => u.user.email === email);
        if (user) {
             if (!user.bills) {
                user.bills = [];
            }
            return user;
        }
    }

    return undefined;
};

export const addTestUser = (newUser: TestUser) => {
    if (typeof window !== 'undefined') {
        const storedUsersRaw = localStorage.getItem('testUsers');
        const localUsers = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];
        
        // Prevent duplicates
        if (!localUsers.some((u:TestUser) => u.user.email === newUser.user.email) && !testUsers.some(u => u.user.email === newUser.user.email)) {
            localUsers.push(newUser);
            localStorage.setItem('testUsers', JSON.stringify(localUsers));
        }
    }
};

export const updateUser = (updatedUser: TestUser) => {
     if (typeof window !== 'undefined') {
        const storedUsersRaw = localStorage.getItem('testUsers');
        const localUsers: TestUser[] = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];
        
        const userIndex = localUsers.findIndex(u => u.user.email === updatedUser.user.email);
        
        if (userIndex > -1) {
            localUsers[userIndex] = updatedUser;
            localStorage.setItem('testUsers', JSON.stringify(localUsers));
        } else {
            // Also check hardcoded users, though we can't update them directly.
            // This logic might need adjustment if hardcoded users are to be "updated" in localStorage.
            const hardcodedUserIndex = testUsers.findIndex(u => u.user.email === updatedUser.user.email);
            if (hardcodedUserIndex > -1) {
                // If it's a hardcoded user, we add an "updated" version to local storage
                // to override it for the current session.
                addTestUser(updatedUser);
            }
        }
    }
}
