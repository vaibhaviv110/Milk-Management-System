
import { useState } from "react";
import {
    Milk,
    CalendarDays,
    ClipboardList,
    Clock3,
    IndianRupee,
    Droplets
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import "./MilkRecords.css";

function MilkRecords() {
    const { t } = useLanguage();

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

                        <h1>{t("myMilkRecords")}</h1>

                        <p>{t("milkRecordsDescription")}</p>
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
                            <h3>{t("totalMilk")}</h3>
                            <p>-- <span>{t("litres")}</span></p>
                        </div>
                    </div>

                    <div className="record-summary-card">
                        <div className="summary-icon">
                            <CalendarDays size={23} />
                        </div>

                        <div>
                            <h3>{t("totalDays")}</h3>
                            <p>-- <span>{t("days")}</span></p>
                        </div>
                    </div>

                    <div className="record-summary-card">
                        <div className="summary-icon">
                            <IndianRupee size={23} />
                        </div>

                        <div>
                            <h3>{t("totalAmount")}</h3>
                            <p>--</p>
                        </div>
                    </div>

                </div>

                <div className="records-table-section">

                    <div className="records-table-header">
                        <div>
                            <h2>{t("dailyMilkHistory")}</h2>
                            <p>{t("dailyMilkHistoryDescription")}</p>
                        </div>

                        <div className="month-filter">
                            <CalendarDays size={18} />

                            <input
                                type="month"
                                value={selectedMonth}
                                onChange={(e) =>
                                    setSelectedMonth(e.target.value)
                                }
                            />
                        </div>
                    </div>

                    <div className="records-empty">

                        <div className="empty-icon">
                            <Clock3 size={38} />
                        </div>

                        <h3>{t("noMilkRecordsAvailable")}</h3>

                        <p>
                            {t("milkRecordsEmptyDescription")}
                        </p>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default MilkRecords;
