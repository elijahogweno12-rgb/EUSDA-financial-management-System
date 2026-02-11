// shared_finance.js - Shared functions between member and treasurer portals

// Data synchronization between portals
class ChurchFinanceSync {
    constructor() {
        this.MEMBER_DATA_KEY = 'church_member_data';
        this.TREASURER_DATA_KEY = 'church_treasurer_data';
        this.PENDING_PAYMENTS_KEY = 'pending_payments';
    }

    // Member submits payment
    submitMemberPayment(paymentData) {
        // Save to member's local storage
        const memberPayments = JSON.parse(localStorage.getItem(this.MEMBER_DATA_KEY) || '[]');
        paymentData.id = `PAY-${Date.now()}`;
        paymentData.submittedAt = new Date().toISOString();
        memberPayments.push(paymentData);
        localStorage.setItem(this.MEMBER_DATA_KEY, JSON.stringify(memberPayments));

        // Add to pending payments for treasurer
        const pendingPayments = JSON.parse(localStorage.getItem(this.PENDING_PAYMENTS_KEY) || '[]');
        pendingPayments.push({
            ...paymentData,
            needsVerification: paymentData.method !== 'cash'
        });
        localStorage.setItem(this.PENDING_PAYMENTS_KEY, JSON.stringify(pendingPayments));

        return paymentData;
    }

    // Treasurer verifies payment
    verifyPayment(paymentId, treasurerName) {
        const pendingPayments = JSON.parse(localStorage.getItem(this.PENDING_PAYMENTS_KEY) || '[]');
        const paymentIndex = pendingPayments.findIndex(p => p.id === paymentId);
        
        if (paymentIndex === -1) return null;
        
        const verifiedPayment = pendingPayments[paymentIndex];
        verifiedPayment.verified = true;
        verifiedPayment.verifiedBy = treasurerName;
        verifiedPayment.verifiedAt = new Date().toISOString();
        
        // Remove from pending
        pendingPayments.splice(paymentIndex, 1);
        localStorage.setItem(this.PENDING_PAYMENTS_KEY, JSON.stringify(pendingPayments));
        
        // Add to treasurer's verified records
        const treasurerData = JSON.parse(localStorage.getItem(this.TREASURER_DATA_KEY) || '{}');
        if (!treasurerData.verifiedPayments) treasurerData.verifiedPayments = [];
        treasurerData.verifiedPayments.push(verifiedPayment);
        localStorage.setItem(this.TREASURER_DATA_KEY, JSON.stringify(treasurerData));
        
        return verifiedPayment;
    }

    // Get all data for treasurer
    getTreasurerDashboardData() {
        const pendingPayments = JSON.parse(localStorage.getItem(this.PENDING_PAYMENTS_KEY) || '[]');
        const treasurerData = JSON.parse(localStorage.getItem(this.TREASURER_DATA_KEY) || '{}');
        
        // Calculate totals
        const totalIncome = (treasurerData.verifiedPayments || [])
            .reduce((sum, payment) => sum + payment.amount, 0);
        
        return {
            pendingPayments,
            verifiedPayments: treasurerData.verifiedPayments || [],
            totalIncome,
            totalPending: pendingPayments.length
        };
    }

    // Get member's personal data
    getMemberData(memberId) {
        const allPayments = JSON.parse(localStorage.getItem(this.MEMBER_DATA_KEY) || '[]');
        return allPayments.filter(payment => payment.memberId === memberId);
    }
}

// Financial calculations
class FinancialCalculator {
    static calculateTithe(income) {
        return income * 0.1; // 10% tithe
    }

    static calculateTotalContributions(contributions) {
        return contributions.reduce((total, contribution) => total + contribution.amount, 0);
    }

    static getMonthlyTotal(contributions, year, month) {
        return contributions
            .filter(c => {
                const date = new Date(c.date);
                return date.getFullYear() === year && date.getMonth() === month;
            })
            .reduce((total, c) => total + c.amount, 0);
    }

    static getCategoryBreakdown(contributions) {
        const breakdown = {};
        contributions.forEach(contribution => {
            if (!breakdown[contribution.category]) {
                breakdown[contribution.category] = 0;
            }
            breakdown[contribution.category] += contribution.amount;
        });
        return breakdown;
    }
}

// Chart utilities
class ChartUtilities {
    static createGivingDistributionChart(ctx, contributions) {
        const breakdown = FinancialCalculator.getCategoryBreakdown(contributions);
        
        return new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(breakdown),
                datasets: [{
                    data: Object.values(breakdown),
                    backgroundColor: [
                        '#1b5e20', '#2e7d32', '#4caf50',
                        '#81c784', '#a5d6a7', '#c8e6c9'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: KES ${context.raw.toLocaleString()}`;
                            }
                        }
                    }
                }
            }
        });
    }

    static createMonthlyTrendChart(ctx, contributions) {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                       'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentYear = new Date().getFullYear();
        
        const monthlyData = months.map((month, index) => {
            return FinancialCalculator.getMonthlyTotal(contributions, currentYear, index);
        });
        
        return new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Contributions (KES)',
                    data: monthlyData,
                    borderColor: '#2e7d32',
                    backgroundColor: 'rgba(46, 125, 50, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'KES ' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }
}

// Payment processing simulation
class PaymentProcessor {
    static simulateMpesaPayment(amount, accountNumber) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const transactionCode = `MP${Date.now().toString().slice(-10)}`;
                resolve({
                    success: true,
                    transactionCode,
                    amount,
                    accountNumber,
                    timestamp: new Date().toISOString()
                });
            }, 2000);
        });
    }

    static generateReceipt(paymentData) {
        return {
            receiptNumber: `RCPT-${Date.now().toString().slice(-8)}`,
            date: new Date().toISOString(),
            paymentData,
            churchDetails: {
                name: "Egerton University SDA Church",
                address: "P.O. Box 536 - 20115, Egerton",
                phone: "0702925019",
                paybill: "4072615"
            }
        };
    }
}

// Export for use in both portals
window.ChurchFinance = {
    sync: new ChurchFinanceSync(),
    calculator: FinancialCalculator,
    charts: ChartUtilities,
    payment: PaymentProcessor
};