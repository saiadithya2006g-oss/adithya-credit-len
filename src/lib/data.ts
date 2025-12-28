
import type { TestUser } from './definitions';
import { generateDeterministicData } from './datagen';

// This hardcoded data is now primarily a fallback or for specific initial users.
// The main logic will now use generateDeterministicData for new users.
export let testUsers: TestUser[] = [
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
        ],
        "bills": [
            { "billId": "BILL-R01", "type": "Electricity", "amount": 910, "dueDate": "2024-12-25", "status": "paid" },
            { "billId": "BILL-R02", "type": "Water", "amount": 260, "dueDate": "2024-12-28", "status": "paid" },
            { "billId": "BILL-R03", "type": "Loan EMI", "amount": 4800, "dueDate": "2025-01-01", "status": "due" }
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
        bills: [
            { "billId": "BILL-S01", "type": "Electricity", "amount": 750, "dueDate": "2024-07-20", "status": "due" },
            { "billId": "BILL-S02", "type": "Water", "amount": 220, "dueDate": "2024-07-22", "status": "due" },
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
        bills: [
             { "billId": "BILL-T01", "type": "Mobile Recharge", "amount": 499, "dueDate": "2024-07-15", "status": "overdue" },
        ],
    },
];

export const getTestUser = (email: string, userDetails?: { uid: string, fullName: string, createdAt: string, profileAvatar: string, dateOfBirth: string }): TestUser | undefined => {
    if (typeof window === 'undefined') {
        const user = testUsers.find(u => u.user.email === email);
        if (user) {
            const { monthlyBills, ...rest } = user;
            return rest;
        }
        return undefined;
    }

    const storedUsersRaw = localStorage.getItem('testUsers');
    let allUsers: TestUser[] = [...testUsers];
    if (storedUsersRaw) {
        const localUsers: TestUser[] = JSON.parse(storedUsersRaw);
        const localUserMap = new Map(localUsers.map(u => [u.user.email, u]));
        allUsers = allUsers.map(hardcodedUser => localUserMap.get(hardcodedUser.user.email) || hardcodedUser);
        localUsers.forEach(localUser => {
            if (!allUsers.some(u => u.user.email === localUser.user.email)) {
                allUsers.push(localUser);
            }
        });
    }

    let user = allUsers.find(u => u.user.email === email);

    if (user) {
        if (!user.bills) user.bills = [];
        const { monthlyBills, ...rest } = user;
        return rest;
    }

    if (userDetails) {
        console.log(`Generating new data for ${email}`);
        const newUserData = generateDeterministicData(userDetails.uid, email, userDetails.fullName, userDetails.createdAt, userDetails.profileAvatar);
        // Add DOB to the newly generated user
        newUserData.user.dateOfBirth = userDetails.dateOfBirth;
        addTestUser(newUserData);
        return newUserData;
    }

    return undefined;
};


export const addTestUser = (newUser: Omit<TestUser, 'monthlyBills'>) => {
    if (typeof window !== 'undefined') {
        const storedUsersRaw = localStorage.getItem('testUsers');
        const localUsers: TestUser[] = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];
        
        const userExists = localUsers.some((u:TestUser) => u.user.email === newUser.user.email) || testUsers.some(u => u.user.email === newUser.user.email);
        
        if (!userExists) {
            localUsers.push(newUser);
            localStorage.setItem('testUsers', JSON.stringify(localUsers));
        } else {
             // Update existing user data in local storage
            const index = localUsers.findIndex((u: TestUser) => u.user.email === newUser.user.email);
            if (index !== -1) {
                localUsers[index] = newUser;
            } else {
                // This case handles updating a hard-coded user by adding it to local storage.
                localUsers.push(newUser);
            }
            localStorage.setItem('testUsers', JSON.stringify(localUsers));
        }
    }
};

export const updateUser = (updatedUser: TestUser) => {
     if (typeof window !== 'undefined') {
        let storedUsersRaw = localStorage.getItem('testUsers');
        let localUsers: TestUser[] = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];
        
        let userFoundAndUpdated = false;

        const localUserIndex = localUsers.findIndex(u => u.user.email === updatedUser.user.email);
        if (localUserIndex > -1) {
            localUsers[localUserIndex] = updatedUser;
            userFoundAndUpdated = true;
        }

        if (!userFoundAndUpdated) {
            const hardcodedUserIndex = testUsers.findIndex(u => u.user.email === updatedUser.user.email);
            if (hardcodedUserIndex > -1) {
                localUsers.push(updatedUser);
            }
        }
        localStorage.setItem('testUsers', JSON.stringify(localUsers));
    }
}
