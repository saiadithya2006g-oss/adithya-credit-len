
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
];

export const getTestUser = (email: string, userDetails?: { uid: string, fullName: string, createdAt: string, profileAvatar: string }): TestUser | undefined => {
    if (typeof window === 'undefined') {
        return testUsers.find(u => u.user.email === email);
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
        return user;
    }

    // If user is not found and details are provided, it's a first-time login, so generate data.
    if (userDetails) {
        console.log(`Generating new data for ${email}`);
        const newUserData = generateDeterministicData(userDetails.uid, email, userDetails.fullName, userDetails.createdAt, userDetails.profileAvatar);
        addTestUser(newUserData);
        return newUserData;
    }

    return undefined;
};


export const addTestUser = (newUser: TestUser) => {
    if (typeof window !== 'undefined') {
        const storedUsersRaw = localStorage.getItem('testUsers');
        const localUsers = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];
        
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
