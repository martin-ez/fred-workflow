import { exportCsv } from "./export";
import { listCheckIns, listHabits } from "./store";

/** Adds the Export button to the Settings page, which downloads every habit's history. */
export function addExportButton(settings: HTMLElement): void {
  const button = document.createElement("button");
  button.textContent = "Export";
  button.onclick = async () => {
    const csv = exportCsv(await listHabits(), await listCheckIns(), new Date());
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "streaks.csv";
    link.click();
  };
  settings.append(button);
}
