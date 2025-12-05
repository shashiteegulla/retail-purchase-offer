
export const calculateRewardPoints = (amount) => {
    let rewardPoints = 0;
    if (amount > 100) {
        rewardPoints += (amount - 100) * 2;
        rewardPoints += 50;
    } else if (amount > 50) {
        rewardPoints += amount - 50;
    }
    //console.log("calculatRewards===>", rewardPoints)
    return rewardPoints
}

export const makeRewardsDetails = (transactions) => {
    const summary = {};
    const monthLabels = {}; // "2024-01" -> "Jan 2024"
    transactions.forEach((tx) => {
        const { customer, amount, date } = tx;
        const pts = calculateRewardPoints(amount);
        console.log(pts)
        const d = new Date(date);
        const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        const monthLabel = d.toLocaleString("default", { month: "short", year: "numeric" });
        monthLabels[monthKey] = monthLabel;
        //console.log(monthLabels);
        console.log(summary)
        if (!summary[customer]) {
            summary[customer] = { months: {}, total: 0 };
        }

        summary[customer].months[monthKey] = (summary[customer].months[monthKey] || 0) + pts;
        summary[customer].total += pts;
    });
    console.log(monthLabels)
    // sorted month keys so columns are ordered
    const allMonthKeys = Object.keys(monthLabels).sort();

    return { summary, monthLabels, monthOrcder: allMonthKeys };
}