import { useState, useEffect } from "react";
import {
  differenceInYears,
  differenceInMonths,
  differenceInDays,
} from "date-fns";

export function useAgeDatefns(birthDateString: string) {
  const [umurTahun, setUmurTahun] = useState<string>("");
  const [umurBulan, setUmurBulan] = useState<string>("");
  const [umurHari, setUmurHari] = useState<string>("");

  useEffect(() => {
    if (!birthDateString) {
      setUmurTahun("");
      setUmurBulan("");
      setUmurHari("");
      return;
    }

    const birthDate = new Date(birthDateString);
    const today = new Date();

    if (isNaN(birthDate.getTime())) return;

    const years = differenceInYears(today, birthDate);
    const dateAfterYears = new Date(birthDate);
    dateAfterYears.setFullYear(birthDate.getFullYear() + years);

    const months = differenceInMonths(today, dateAfterYears);
    const dateAfterMonths = new Date(dateAfterYears);
    dateAfterMonths.setMonth(dateAfterYears.getMonth() + months);

    const days = differenceInDays(today, dateAfterMonths);

    setUmurTahun(years.toString());
    setUmurBulan(months.toString());
    setUmurHari(days.toString());
  }, [birthDateString]);

  return { umurTahun, umurBulan, umurHari };
}
