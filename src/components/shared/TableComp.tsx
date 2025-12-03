"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { ChevronUp, ChevronDown } from "lucide-react";

import { Patient } from "@/types/patient.type";
import { SortKey, SortDirection } from "@/types/table.type";
interface TableCompProps {
  patients: Patient[];
  isLoading: boolean;
  sortDirection: SortDirection;
  onSort: (key: SortKey) => void;
}

function SortIcon({ direction }: { direction: SortDirection }) {
  if (direction === "asc") {
    return <ChevronUp className="ml-1 h-3 w-3" />;
  }

  return <ChevronDown className="ml-1 h-3 w-3" />;
}

export function TableComp({
  patients,
  sortDirection,
  onSort,
  isLoading,
}: TableCompProps) {
  return (
    <Table className="border">
      <TableHeader className="bg-gray-400 ">
        <TableRow>
          {/* <TableHead className="w-[100px] ">No</TableHead> */}
          <TableHead className="flex items-center gap-2">
            Nama
            <div onClick={() => onSort("nama")} className="cursor-pointer">
              <SortIcon direction={sortDirection} />
            </div>
          </TableHead>
          <TableHead>NIK</TableHead>
          <TableHead>Diagnosa Masuk</TableHead>
          <TableHead className="flex items-center gap-2">
            Tanggal Masuk
            <div onClick={() => onSort("tgl_masuk")} className="cursor-pointer">
              <SortIcon direction={sortDirection} />
            </div>
          </TableHead>
          <TableHead>Dokter Penanggung Jawab</TableHead>
          <TableHead>Ruangan</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={5}>Loading...</TableCell>
          </TableRow>
        ) : patients.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5}>No data</TableCell>
          </TableRow>
        ) : (
          patients?.map((pasien: Patient) => (
            <TableRow key={pasien.id}>
              {/* <TableCell className="font-medium">{pasien.id}</TableCell> */}
              <TableCell>{pasien.nama}</TableCell>
              <TableCell>{pasien.nik}</TableCell>
              <TableCell>{pasien.diagnosa_masuk}</TableCell>
              <TableCell>{pasien.tgl_masuk}</TableCell>
              <TableCell>{pasien.dokter_pj}</TableCell>
              <TableCell>{pasien.ruangan}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
