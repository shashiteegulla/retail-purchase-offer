import { tdStyle, thStyle } from "./RewardsComponent";
import { calculateRewardPoints } from "../utils"
export default function CustomerTransactionsComponent({ transactions }) {
    return (
        <table
            style={{
                borderCollapse: "collapse",
                width: "100%",
            }}
        >
            <thead>
                <tr>
                    <th style={thStyle}>Customer</th>
                    <th style={thStyle}>Date</th>
                    <th style={thStyle}>Amount ($)</th>
                    <th style={thStyle}>Points</th>
                </tr>
            </thead>
            <tbody>
                {transactions.map((tx) => (
                    <tr key={tx.id}>
                        <td style={tdStyle}>{tx.customer}</td>
                        <td style={tdStyle}>
                            {new Date(tx.date).toLocaleDateString()}
                        </td>
                        <td style={tdStyle}>{tx.amount.toFixed(2)}</td>
                        <td style={tdStyle}>{calculateRewardPoints(tx.amount)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}