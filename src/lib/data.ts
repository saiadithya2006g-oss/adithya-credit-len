
import type { TestUser } from './definitions';

export let testUsers: TestUser[] = [
    {
        "user": {
            "uid": "U001",
            "email": "ravi.kumar@test.com",
            "fullName": "Ravi Kumar",
            "phoneNumber": "+91-9876543210",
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
            { "month": "2013", "score": 620 },
            { "month": "2016", "score": 679 },
            { "month": "2019", "score": 710 },
            { "month": "2022", "score": 731 },
            { "month": "2024", "score": 745 }
        ],
        "bills": [
            { "billId": "BILL-R01", "type": "Electricity", "amount": 910, "dueDate": "2024-12-25", "status": "paid" },
            { "billId": "BILL-R02", "type": "Water", "amount": 260, "dueDate": "2024-12-28", "status": "paid" },
            { "billId": "BILL-R03", "type": "Loan EMI", "amount": 4800, "dueDate": "2025-01-01", "status": "due" }
        ]
    },
    {
        "user": {
            "uid": "U002",
            "email": "sita.devi@test.com",
            "fullName": "Sita Devi",
            "phoneNumber": "+91-8765432109",
            "createdAt": "2013-01-01T14:45:00Z",
            "profileAvatar": "2",
            "age": 41,
            "occupation": "Tailor",
            "annualIncome": 180000
        },
        "beneficiary": {
            "beneficiaryId": "NBCFDC-2013-002",
            "userId": "U002",
            "businessType": "tailoring_services",
            "businessName": "Devi's Tailoring",
            "yearsInBusiness": 12,
            "address": {
                "street": "12 Fashion Lane, Karol Bagh",
                "city": "New Delhi",
                "state": "DL",
                "postalCode": "110005",
                "country": "India"
            }
        },
        "creditScore": {
            "scoreId": "SCORE-2024-002",
            "compositeScore": 510,
            "repaymentScore": 85,
            "incomeScore": 70,
            "loanUtilizationScore": 60,
            "riskBand": "high_risk_high_need",
            "scoreDate": "2024-12-31T00:00:00Z"
        },
        "loans": [],
        "scoreHistory": [
            { "month": "2013", "score": 420 },
            { "month": "2018", "score": 461 },
            { "month": "2024", "score": 510 }
        ],
        "bills": [
            { "billId": "BILL-S01", "type": "Electricity", "amount": 550, "dueDate": "2024-11-25", "status": "overdue" },
            { "billId": "BILL-S02", "type": "Electricity", "amount": 550, "dueDate": "2024-12-25", "status": "due" }
        ]
    },
    {
        "user": {
            "uid": "U003",
            "email": "ramesh.naik@test.com",
            "fullName": "Ramesh Naik",
            "phoneNumber": "+91-7654321098",
            "createdAt": "2014-01-01T09:15:00Z",
            "profileAvatar": "3",
            "age": 38,
            "occupation": "Farmer",
            "annualIncome": 210000
        },
        "beneficiary": {
            "beneficiaryId": "NBCFDC-2014-003",
            "userId": "U003",
            "businessType": "other",
            "businessName": "Naik's Farm",
            "yearsInBusiness": 11,
            "address": {
                "street": "89 Village Farm, Azadpur",
                "city": "Delhi",
                "state": "DL",
                "postalCode": "110033",
                "country": "India"
            }
        },
        "creditScore": {
            "scoreId": "SCORE-2024-003",
            "compositeScore": 483,
            "repaymentScore": 92,
            "incomeScore": 80,
            "loanUtilizationScore": 75,
            "riskBand": "high_risk_low_need",
            "scoreDate": "2024-12-31T00:00:00Z"
        },
        "loans": [],
        "scoreHistory": [
            { "month": "2014", "score": 382 },
            { "month": "2019", "score": 457 },
            { "month": "2024", "score": 483 }
        ],
        "bills": [
            { "billId": "BILL-N01", "type": "Water", "amount": 190, "dueDate": "2024-12-28", "status": "paid" }
        ]
    },
    {
        "user": {
            "uid": "U004",
            "email": "anil.sharma@test.com",
            "fullName": "Anil Sharma",
            "phoneNumber": "+91-6543210987",
            "createdAt": "2014-01-01T09:15:00Z",
            "profileAvatar": "4",
            "age": 29,
            "occupation": "Shop Owner",
            "annualIncome": 350000
        },
        "beneficiary": {
            "beneficiaryId": "NBCFDC-2014-004",
            "userId": "U004",
            "businessType": "small_retail",
            "businessName": "Sharma's Shop",
            "yearsInBusiness": 11,
            "address": {
                "street": "90 Market Lane, Chandni Chowk",
                "city": "Delhi",
                "state": "DL",
                "postalCode": "110006",
                "country": "India"
            }
        },
        "creditScore": {
            "scoreId": "SCORE-2024-004",
            "compositeScore": 622,
            "repaymentScore": 85,
            "incomeScore": 92,
            "loanUtilizationScore": 88,
            "riskBand": "medium_risk",
            "scoreDate": "2024-12-31T00:00:00Z"
        },
        "loans": [],
        "scoreHistory": [
            { "month": "2014", "score": 440 },
            { "month": "2019", "score": 555 },
            { "month": "2024", "score": 622 }
        ],
        "bills": [
            { "billId": "BILL-A01", "type": "Mobile Recharge", "amount": 390, "dueDate": "2024-12-20", "status": "paid" }
        ]
    },
    {
        "user": {
            "uid": "U005",
            "email": "lakshmi.bai@test.com",
            "fullName": "Lakshmi Bai",
            "phoneNumber": "+91-5432109876",
            "createdAt": "2015-01-01T09:15:00Z",
            "profileAvatar": "5",
            "age": 45,
            "occupation": "Vendor",
            "annualIncome": 150000
        },
        "beneficiary": {
            "beneficiaryId": "NBCFDC-2015-005",
            "userId": "U005",
            "businessType": "vegetable_vendor",
            "businessName": "Lakshmi's Stall",
            "yearsInBusiness": 10,
            "address": {
                "street": "Street Vendor Stall 5, Lajpat Nagar",
                "city": "Delhi",
                "state": "DL",
                "postalCode": "110024",
                "country": "India"
            }
        },
        "creditScore": {
            "scoreId": "SCORE-2024-005",
            "compositeScore": 400,
            "repaymentScore": 60,
            "incomeScore": 50,
            "loanUtilizationScore": 40,
            "riskBand": "very_high_risk",
            "scoreDate": "2024-12-31T00:00:00Z"
        },
        "loans": [],
        "scoreHistory": [
            { "month": "2015", "score": 350 },
            { "month": "2019", "score": 380 },
            { "month": "2024", "score": 400 }
        ],
        "bills": []
    }
];

export const getTestUser = (email: string): TestUser | undefined => {
    if (typeof window !== 'undefined') {
        const storedUsersRaw = localStorage.getItem('testUsers');
        // Start with the hardcoded users
        let allUsers = [...testUsers];
        
        if (storedUsersRaw) {
            const localUsers: TestUser[] = JSON.parse(storedUsersRaw);
            // Create a map of local users by email to easily override hardcoded ones
            const localUserMap = new Map(localUsers.map(u => [u.user.email, u]));
            
            // Merge local users, overriding hardcoded ones if emails match
            const mergedUsers: TestUser[] = allUsers.map(hardcodedUser => 
                localUserMap.get(hardcodedUser.user.email) || hardcodedUser
            );

            // Add any local users that were not in the hardcoded list
            localUsers.forEach(localUser => {
                if (!allUsers.some(u => u.user.email === localUser.user.email)) {
                    mergedUsers.push(localUser);
                }
            });
            allUsers = mergedUsers;
        }

        const user = allUsers.find(u => u.user.email === email);
        
        if (user) {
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
        
        let userFoundAndUpdated = false;

        // Try to update in localUsers first
        const localUserIndex = localUsers.findIndex(u => u.user.email === updatedUser.user.email);
        if (localUserIndex > -1) {
            localUsers[localUserIndex] = updatedUser;
            localStorage.setItem('testUsers', JSON.stringify(localUsers));
            userFoundAndUpdated = true;
        }

        // If not found in local, it might be a hardcoded user we need to "override"
        if (!userFoundAndUpdated) {
            const hardcodedUserIndex = testUsers.findIndex(u => u.user.email === updatedUser.user.email);
            if (hardcodedUserIndex > -1) {
                // Add the updated version to local storage to act as an override
                localUsers.push(updatedUser);
                localStorage.setItem('testUsers', JSON.stringify(localUsers));
            }
        }
    }
}
