import { useEffect, useState } from "react";

export default function useChartFilters(onReload) {
  const [activeRange, setActiveRange] = useState("lastMonth");
  const [fromDate, setFromDate] = useState("2025-09-01");
  const [toDate, setToDate] = useState("2025-10-01");

  useEffect(() => {
    if (onReload) {
      onReload({ activeRange, fromDate, toDate });
    }
  }, [activeRange, fromDate, toDate]);

  return {
    activeRange,
    setActiveRange,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
  };
}
