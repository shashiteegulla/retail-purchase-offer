export default function RewardsComponent({ summary, monthOrder, monthLabels }) {
    const customers = Object.keys(summary);

    return (
        <table style={{
            borderCollapse: "collapse",
            width: "100%",
            marginBottom: 30,
        }}>
            <thead>
                <tr>
                    <th style={thStyle}>Name</th>
                    {monthOrder && monthOrder.length > 0 && monthOrder.map((m) => (
                        <th key={m} style={thStyle}>
                            {monthLabels[m]}
                        </th>
                    ))}
                    <th style={thStyle}>Total Reward Points</th>
                </tr>
            </thead>
            <tbody>
                {customers.map((cust) => {
                    const info = summary[cust];
                    return (
                        <tr key={cust}>
                            <td style={tdStyle}>{cust}</td>
                            {monthOrder && monthOrder.length > 0 && monthOrder.map((m) => (
                                <td key={m} style={tdStyle}>
                                    {info.months[m] || 0}
                                </td>
                            ))}
                            <td style={tdStyle}>{info.total}</td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}

export const thStyle = {
    border: "2px solid #f4f4f4",
    padding: "8px",
    backgroundColor: "#ccc"
};

export const tdStyle = {
    border: "2px solid #ccc",
    padding: "8px",
    backgroundColor: "#f5f5f5"
};
