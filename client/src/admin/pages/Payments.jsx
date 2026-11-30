
import {
    CreditCard,
    IndianRupee,
    CheckCircle2,
    Clock3,
    Search,
    Download,
    Receipt
} from "lucide-react";

import { useState } from "react";
import "./Payments.css";

function Payments() {
    const [search, setSearch] = useState("");

    // Real payment data MongoDB backend connect થયા પછી આવશે.
    const payments = [];

    const summary = [
        {
            title: "Total Payments",
            value: "--",
            icon: <CreditCard />,
            color: "blue"
        },
        {
            title: "Paid Amount",
            value: "₹ --",
            icon: <CheckCircle2 />,
            color: "green"
        },
        {
            title: "Pending Amount",
            value: "₹ --",
            icon: <Clock3 />,
            color: "orange"
        },
        {
            title: "Total Collection",
            value: "₹ --",
            icon: <IndianRupee />,
            color: "purple"
        }
    ];

    const filteredPayments = payments.filter((payment) =>
        payment.customerName?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="payments-page">

            <div className="payments-header">
                <div>
                    <span className="payments-label">MILKCARE ADMIN PANEL</span>
                    <h1>Payment Management</h1>
                    <p>Manage customer payments and pending bills.</p>
                </div>

                <button
                    className="payment-export-btn"
                    onClick={() =>
                        alert("Payment report export will be available after backend integration.")
                    }
                >
                    <Download size={18} />
                    Export Report
                </button>
            </div>

            {/* Summary Cards */}
            <div className="payment-summary">
                {summary.map((item, index) => (
                    <div className="payment-summary-card" key={index}>
                        <div className={`payment-icon ${item.color}`}>
                            {item.icon}
                        </div>

                        <div>
                            <p>{item.title}</p>
                            <h2>{item.value}</h2>
                        </div>
                    </div>
                ))}
            </div>

            {/* Payment Table */}
            <div className="payment-table-card">

                <div className="payment-table-header">
                    <div>
                        <h2>Payment History</h2>
                        <p>View customer payment transactions</p>
                    </div>

                    <div className="payment-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search customer..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="payment-table-wrapper">
                    <table className="payment-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Bill Month</th>
                                <th>Bill Amount</th>
                                <th>Paid Amount</th>
                                <th>Due Amount</th>
                                <th>Payment Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredPayments.length > 0 ? (
                                filteredPayments.map((payment) => (
                                    <tr key={payment._id}>
                                        <td>{payment.customerName}</td>
                                        <td>{payment.billMonth}</td>
                                        <td>₹ {payment.billAmount}</td>
                                        <td>₹ {payment.paidAmount}</td>
                                        <td>₹ {payment.dueAmount}</td>
                                        <td>{payment.paymentDate}</td>
                                        <td>
                                            <span className={`payment-status ${payment.status}`}>
                                                {payment.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="payment-view-btn">
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8">
                                        <div className="payment-empty">
                                            <div className="payment-empty-icon">
                                                <Receipt size={32} />
                                            </div>

                                            <h3>No Payment Records Found</h3>

                                            <p>
                                                Payment records will appear here
                                                once the database is connected.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
}

export default Payments;
