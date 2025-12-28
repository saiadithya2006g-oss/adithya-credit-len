

import type { TestUser, Bill } from './definitions';
import { generateDeterministicData } from './datagen';

// This hardcoded data is now primarily a fallback or for specific initial users.
// The main logic will now use generateDeterministicData for new users.
const hardcodedBills: Record<string, Bill[]> = {
    "ravi.kumar@test.com": [
        { "billId": "BILL-R01", "type": "Electricity", "amount": 910, "dueDate": "2024-12-25", "status": "paid" },
        { "billId": "BILL-R02", "type": "Water", "amount": 260, "dueDate": "2024-12-28", "status": "paid" },
        { "billId": "BILL-R03", "type": "Loan EMI", "amount": 4800, "dueDate": "2025-01-01", "status": "due" }
    ],
    "sar.khan@test.com": [
        { "billId": "BILL-S01", "type": "Electricity", "amount": 750, "dueDate": "2024-07-20", "status": "due" },
        { "billId": "BILL-S02", "type": "Water", "amount": 220, "dueDate": "2024-07-22", "status": "due" },
    ],
     "rajesh.kumar@test.com": [
        { "billId": "BILL-T01", "type": "Mobile Recharge", "amount": 499, "dueDate": "2024-07-15", "status": "overdue" },
    ]
}


export let testUsers: Omit<TestUser, 'bills'>[] = [
    // Ravi Kumar's data is kept as a baseline example.
    {
        "user": {
            "uid": "U001",
            "email": "ravi.kumar@test.com",
            "fullName": "Ravi Kumar",
            "phoneNumber": "+91-9876543210",
            "dateOfBirth": "1990-05-15",
            "createdAt": "2013-01-01T10:30:00Z",
            "profileAvatar": "1",
            "age": 34,
            "occupation": "Electrician",
            "annualIncome": 240000
        },
        "beneficiary": {
            "beneficiaryId": "NBCFDC-2013-001",
            "userId": "U001",
            "businessType": "small_retail",
            "businessName": "Kumar's Electricals",
            "yearsInBusiness": 12,
            "address": {
                "street": "45 Market Road, Laxmi Nagar",
                "city": "Delhi",
                "state": "DL",
                "postalCode": "110092",
                "country": "India"
            }
        },
        "creditScore": {
            "scoreId": "SCORE-2024-001",
            "compositeScore": 745,
            "repaymentScore": 100,
            "incomeScore": 95,
            "loanUtilizationScore": 80,
            "riskBand": "low_risk_high_need",
            "scoreDate": "2024-12-31T00:00:00Z"
        },
        "loans": [
            {
                "loanId": "LOAN-2022-001",
                "loanAmount": 150000,
                "disbursementDate": "2022-01-15",
                "loanTenure": 36,
                "repaymentStatus": "on-time",
                "emiAmount": 4800,
                "emiPaid": 24,
                "emiPending": 12
            }
        ],
        "scoreHistory": [
            { "month": "Jan 24", "score": 731 },
            { "month": "Feb 24", "score": 733 },
            { "month": "Mar 24", "score": 735 },
            { "month": "Apr 24", "score": 738 },
            { "month": "May 24", "score": 742 },
            { "month": "Jun 24", "score": 745 }
        ]
    },
     {
        user: {
            uid: 'U006',
            email: 'sar.khan@test.com',
            fullName: 'Sar Khan',
            phoneNumber: '+91-9988776655',
            dateOfBirth: "1993-02-20",
            createdAt: '2015-06-10T12:00:00Z',
            profileAvatar: '6',
            age: 31,
            occupation: 'Carpenter',
        },
        beneficiary: {
            beneficiaryId: 'NBCFDC-2015-006',
            userId: 'U006',
            businessType: 'carpentry',
            businessName: "Khan's Fine Woods",
            yearsInBusiness: 6,
            address: {
                street: '10 Artisan Lane',
                city: 'Jaipur',
                state: 'RJ',
                postalCode: '302017',
                country: 'India',
            },
        },
        creditScore: {
            scoreId: 'SCORE-2024-006',
            compositeScore: 680,
            repaymentScore: 85,
            incomeScore: 75,
            loanUtilizationScore: 88,
            riskBand: 'low_risk_high_need',
            scoreDate: '2024-06-30T00:00:00Z',
        },
        loans: [],
        scoreHistory: [
            { month: 'Jan 24', score: 660 },
            { month: 'Feb 24', score: 665 },
            { month: 'Mar 24', score: 670 },
            { month: 'Apr 24', score: 672 },
            { month: 'May 24', score: 678 },
            { month: 'Jun 24', score: 680 },
        ],
    },
    {
        user: {
            uid: 'U007',
            email: 'rajesh.kumar@test.com',
            fullName: 'Rajesh Kumar',
            phoneNumber: '+91-9123456789',
            dateOfBirth: "1996-11-30",
            createdAt: '2018-03-12T09:00:00Z',
            profileAvatar: '7',
            age: 28,
            occupation: 'Delivery Driver',
        },
        beneficiary: {
            beneficiaryId: 'NBCFDC-2018-007',
            userId: 'U007',
            businessType: 'logistics',
            businessName: "Rajesh's Quick Delivery",
            yearsInBusiness: 3,
            address: {
                street: '7 Speedy Gonzales Alley',
                city: 'Bengaluru',
                state: 'KA',
                postalCode: '560001',
                country: 'India',
            },
        },
        creditScore: {
            scoreId: 'SCORE-2024-007',
            compositeScore: 580,
            repaymentScore: 70,
            incomeScore: 60,
            loanUtilizationScore: 75,
            riskBand: 'high_risk_high_need',
            scoreDate: '2024-06-30T00:00:00Z',
        },
        loans: [],
        scoreHistory: [
            { month: 'Jan 24', score: 550 },
            { month: 'Feb 24', score: 560 },
            { month: 'Mar 24', score: 555 },
            { month: 'Apr 24', score: 570 },
            { month: 'May 24', score: 575 },
            { month: 'Jun 24', score: 580 },
        ],
    },
];

type FullTestUser = TestUser & { bills: Bill[] };

export const getTestUser = (email: string, userDetails?: { uid: string, fullName: string, createdAt: string, profileAvatar: string, dateOfBirth: string }): FullTestUser | undefined => {
    // For server-side rendering, return hardcoded data if available.
    if (typeof window === 'undefined') {
        const user = testUsers.find(u => u.user.email === email);
        if (!user) return undefined;
        return {
            ...user,
            bills: hardcodedBills[email] || []
        };
    }
    
    const userKey = `user_${email}`;
    const storedUserRaw = localStorage.getItem(userKey);

    // If user exists in localStorage, return that.
    if (storedUserRaw) {
        const user = JSON.parse(storedUserRaw) as TestUser;
         return {
            ...user,
            bills: hardcodedBills[email] || []
        };
    }

    // Check hardcoded users as a fallback.
    const hardcodedUser = testUsers.find(u => u.user.email === email);
    if (hardcodedUser) {
         return {
            ...hardcodedUser,
            bills: hardcodedBills[email] || []
        };
    }

    // If no user found and userDetails are provided, generate a new user.
    if (userDetails) {
        console.log(`Generating new data for ${email}`);
        const newUserData = generateDeterministicData(userDetails.uid, email, userDetails.fullName, userDetails.createdAt, userDetails.profileAvatar);
        // Add DOB to the newly generated user
        if(userDetails.dateOfBirth) {
            newUserData.user.dateOfBirth = userDetails.dateOfBirth;
        }
        addTestUser(newUserData);
        return {
            ...newUserData,
            bills: [] // New users have no bill history initially
        };
    }

    return undefined;
};


export const addTestUser = (newUser: TestUser) => {
    if (typeof window !== 'undefined') {
        const userKey = `user_${newUser.user.email}`;
        const existingUser = localStorage.getItem(userKey);
        const hardcodedUserExists = testUsers.some(u => u.user.email === newUser.user.email);

        if (!existingUser && !hardcodedUserExists) {
             localStorage.setItem(userKey, JSON.stringify(newUser));
        }
    }
};

export const updateUser = (updatedUser: TestUser) => {
     if (typeof window !== 'undefined') {
        const userKey = `user_${updatedUser.user.email}`;
        localStorage.setItem(userKey, JSON.stringify(updatedUser));
    }
}
