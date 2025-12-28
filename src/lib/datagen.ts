
import type { TestUser, MonthlyBill, ScoreHistory, CreditScore } from './definitions';

// Pseudo-random number generator for deterministic results
class PRNG {
    private seed: number;
    constructor(seed: string) {
        this.seed = this.hashString(seed);
    }
    private hashString(str: string): number {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = (hash << 5) - hash + char;
            hash |= 0; // Convert to 32bit integer
        }
        return hash;
    }
    // LCG algorithm
    next(min: number, max: number): number {
        this.seed = (this.seed * 9301 + 49297) % 233280;
        const rnd = this.seed / 233280;
        return min + rnd * (max - min);
    }
    nextInt(min: number, max: number): number {
        return Math.floor(this.next(min, max + 1));
    }
}

const occupations = ['Electrician', 'Tailor', 'Farmer', 'Shop Owner', 'Vendor', 'Carpenter', 'Plumber'];
const regions: ('rural' | 'semi-urban' | 'urban')[] = ['rural', 'semi-urban', 'urban'];

function calculateCreditScore(monthlyBills: MonthlyBill[]): { score: number, repaymentScore: number, incomeScore: number } {
    if (monthlyBills.length === 0) return { score: 300, repaymentScore: 0, incomeScore: 0 };

    let onTimePayments = 0;
    let latePayments = 0;
    let missedPayments = 0;
    let totalPayments = 0;
    let totalDelayDays = 0;
    let totalMobileAmount = 0;
    
    const yearlyData: { [year: number]: { onTime: number, total: number, late: number } } = {};

    monthlyBills.forEach(bill => {
        if (!yearlyData[bill.year]) {
            yearlyData[bill.year] = { onTime: 0, total: 0, late: 0 };
        }
        
        const utilities: ('electricity' | 'water' | 'mobile')[] = ['electricity', 'water', 'mobile'];
        utilities.forEach(util => {
            const payment = bill[util];
            totalPayments++;
            yearlyData[bill.year].total++;

            if (payment.status === 'on-time') {
                onTimePayments++;
                yearlyData[bill.year].onTime++;
            }
            if (payment.status === 'late') {
                latePayments++;
                totalDelayDays += payment.delayDays;
                yearlyData[bill.year].late++;
            }
            if (payment.status === 'missed') {
                missedPayments++;
            }
        });
        totalMobileAmount += bill.mobile.amount;
    });

    const onTimePercentage = (onTimePayments / totalPayments) * 100;
    const mobileConsistency = Math.min(1, (totalMobileAmount / monthlyBills.length) / 300); // Normalize against an average
    
    // Improvement trend
    const years = Object.keys(yearlyData).map(Number).sort();
    let improvementScore = 0;
    if (years.length > 1) {
        const firstYearPerc = (yearlyData[years[0]].onTime / yearlyData[years[0]].total) * 100;
        const lastYearPerc = (yearlyData[years[years.length - 1]].onTime / yearlyData[years[years.length-1]].total) * 100;
        improvementScore = Math.max(0, (lastYearPerc - firstYearPerc) * 0.5); // Reward improvement
    }

    const repaymentScore = Math.max(0, Math.min(100, onTimePercentage * 0.8 + improvementScore - (missedPayments * 5)));
    const incomeScore = Math.max(0, Math.min(100, mobileConsistency * 50 + (1 - latePayments / totalPayments) * 50));


    const score = 300 + (repaymentScore * 2.5) + (incomeScore * 2) - (latePayments * 5) - (missedPayments * 20);

    return {
        score: Math.max(300, Math.min(900, Math.round(score))),
        repaymentScore: Math.round(repaymentScore),
        incomeScore: Math.round(incomeScore),
    };
}


function getRiskBand(score: number, need: 'high' | 'low'): CreditScore['riskBand'] {
    const isLowRisk = score >= 650;

    if (isLowRisk) {
        return need === 'high' ? 'low_risk_high_need' : 'low_risk_low_need';
    } else {
        return need === 'high' ? 'high_risk_high_need' : 'high_risk_low_need';
    }
}

export function generateDeterministicData(uid: string, email: string, fullName: string, createdAt: string, profileAvatar: string): Omit<TestUser, 'monthlyBills'> {
    const prng = new PRNG(uid);
    const startYear = new Date(createdAt).getFullYear() - prng.nextInt(1, 5); // User exists for 1-5 years before signup
    const endYear = new Date().getFullYear();
    
    const monthlyBills: MonthlyBill[] = [];
    const scoreHistory: ScoreHistory[] = [];

    // Base values modified by PRNG
    const baseElectricity = prng.nextInt(300, 800);
    const baseWater = prng.nextInt(100, 300);
    const baseMobile = prng.nextInt(150, 500);
    const initialDiscipline = prng.next(0.6, 0.85); // Starting on-time payment probability

    for (let year = startYear; year <= endYear; year++) {
        const yearBills: MonthlyBill[] = [];
        // Simulate improving discipline over time
        const discipline = initialDiscipline + ((year - startYear) / (endYear - startYear)) * (0.98 - initialDiscipline);

        for (let month = 1; month <= 12; month++) {
            // Seasonal variation
            const seasonFactor = 1 + Math.sin((month / 12) * 2 * Math.PI) * 0.15; // +15% in summer
            
            const createPayment = (baseAmount: number) => {
                const amount = baseAmount * seasonFactor * prng.next(0.9, 1.1);
                let status: 'on-time' | 'late' | 'missed' = 'on-time';
                let delayDays = 0;
                const roll = prng.next(0, 1);
                if (roll > discipline) {
                    if (roll > discipline + 0.1) {
                         status = 'missed';
                    } else {
                        status = 'late';
                        delayDays = prng.nextInt(1, 15);
                    }
                }
                return { amount, status, delayDays };
            };

            const bill: MonthlyBill = {
                year,
                month,
                electricity: createPayment(baseElectricity),
                water: createPayment(baseWater),
                mobile: createPayment(baseMobile),
            };
            monthlyBills.push(bill);
            yearBills.push(bill);
        }
        
        // Calculate score at the end of each year for history
        const yearlyScore = calculateCreditScore(monthlyBills).score;
        scoreHistory.push({ month: String(year), score: yearlyScore });
    }

    const finalScores = calculateCreditScore(monthlyBills);
    const finalCreditScore = finalScores.score;

    // Generate recent score history for the chart (last 12 months)
    const recentScoreHistory: ScoreHistory[] = [];
    const last12MonthsBills = monthlyBills.slice(-12);
    for(let i=0; i<12; i++){
        const monthBills = monthlyBills.slice(0, monthlyBills.length - 12 + i + 1);
        const monthDate = new Date();
        monthDate.setMonth(monthDate.getMonth() - (11 - i));
        recentScoreHistory.push({
            month: monthDate.toLocaleString('default', { month: 'short', year: 'numeric' }),
            score: calculateCreditScore(monthBills).score
        });
    }

    const need = prng.next(0,1) > 0.5 ? 'high' : 'low';


    const generatedUser: Omit<TestUser, 'monthlyBills'> = {
        user: {
            uid: uid,
            email: email,
            fullName: fullName,
            phoneNumber: `+91-${prng.nextInt(6,9)}${String(prng.nextInt(100000000, 999999999)).padStart(9,'0')}`,
            createdAt: createdAt,
            profileAvatar: profileAvatar,
            age: prng.nextInt(18, 60),
            occupation: occupations[prng.nextInt(0, occupations.length - 1)],
            region: regions[prng.nextInt(0, regions.length - 1)],
        },
        beneficiary: {
            beneficiaryId: `NBCFDC-${new Date().getFullYear()}-${prng.nextInt(1000, 9999)}`,
            userId: uid,
            businessType: 'not_set',
            businessName: 'N/A',
            yearsInBusiness: prng.nextInt(0, 10),
            address: { street: '', city: '', state: '', postalCode: '', country: 'India' },
        },
        creditScore: {
            scoreId: `SCORE-${new Date().getFullYear()}-${prng.nextInt(1000, 9999)}`,
            compositeScore: finalCreditScore,
            repaymentScore: finalScores.repaymentScore,
            incomeScore: finalScores.incomeScore,
            loanUtilizationScore: prng.nextInt(40, 90), // Placeholder
            riskBand: getRiskBand(finalCreditScore, need),
            scoreDate: new Date().toISOString(),
        },
        loans: [],
        scoreHistory: recentScoreHistory,
        bills: [],
    };

    return generatedUser;
}
