import { Patient } from "@/types/patient.type";

export type SortKey = "nama" | "tgl_masuk";
export type SortDirection = "asc" | "desc";

export interface TableCompProps {
  patients: Patient[];
  isLoading: boolean;
  sortKey: SortKey;
  sortDirection: SortDirection;
  onSort: (key: SortKey) => void;
}
