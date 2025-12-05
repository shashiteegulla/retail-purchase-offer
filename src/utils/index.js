
export const calculateRewardPoints = (amount) => {
    let rewardPoints = 0;
    if (amount > 100) {
        rewardPoints += (amount - 100) * 2;
        rewardPoints += 50;
    } else if (amount > 50) {
        rewardPoints += amount - 50;
    }
    return rewardPoints
}

export const makeRewardsDetails = (data) => {
    const summary = {};
    const monthLabels = {};
    data.forEach((tx) => {
        const { customer, amount, date } = tx;
        const pts = calculateRewardPoints(amount);
        console.log(pts)
        const d = new Date(date);
        const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        const monthLabel = d.toLocaleString("default", { month: "short", year: "numeric" });
        monthLabels[monthKey] = monthLabel;
        console.log(summary)
        if (!summary[customer]) {
            summary[customer] = { months: {}, total: 0 };
        }

        summary[customer].months[monthKey] = (summary[customer].months[monthKey] || 0) + pts;
        summary[customer].total += pts;
    });
    const allMonthKeys = Object.keys(monthLabels).sort();

    return { summary, monthLabels, monthOrcder: allMonthKeys };
}