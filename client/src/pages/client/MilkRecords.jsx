
import { useState } from "react";
import {
    Milk,
    CalendarDays,
    ClipboardList,
    Clock3,
    IndianRupee,
    Droplets
} from "lucide-react";

import "./MilkRecords.css";

function MilkRecords() {
    const [selectedMonth, setSelectedMonth] = useState(
        new Date().toISOString().slice(0, 7)
    );

    return (
        <div className="records-page">
            <div className="records-container">

                <div className="records-heading">
                    <div>
                        <span className="records-tag">
                            <Milk size={16} /> MILKCARE
                        </span>
                        <h1>My Milk Records</h1>
                        <p>View your daily morning and evening milk records.</p>
                    </div>

                    <div className="records-heading-icon">
                        <ClipboardList size={38} />
                    </div>
                </div>

                <div className="records-summary">
                    <div className="record-summary-card">
                        <div className="summary-icon">
                            <Droplets size={23} />
                        </div>
                        <div>
                            <h3>Total Milk</h3>
                            <p>-- <span>Litres</span></p>
                        </div>
                    </div>

                    <div className="record-summary-card">
                        <div className="summary-icon">
                            <CalendarDays size={23} />
                        </div>
                        <div>
                            <h3>Total Days</h3>
                            <p>-- <span>Days</span></p>
                        </div>
                    </div>

                    <div className="record-summary-card">
                        <div className="summary-icon">
                            <IndianRupee size={23} />
                        </div>
                        <div>
                            <h3>Total Amount</h3>
                            <p>--</p>
                        </div>
                    </div>
                </div>

                <div className="records-table-section">
                    <div className="records-table-header">
                        <div>
                            <h2>Daily Milk History</h2>
                            <p>Your daily milk collection details</p>
                        </div>

                        <div className="month-filter">
                            <CalendarDays size={18} />
                            <input
                                type="month"
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="records-empty">
                        <div className="empty-icon">
                            <Clock3 size={38} />
                        </div>

                        <h3>No Milk Records Available</h3>
                        <p>
                            Your milk records will appear here once they are
                            connected to your MilkCare account.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default MilkRecords;
