"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Patient } from "@/types/patient.type";

interface TableCompProps {
  patients: Patient[];
  isLoading: boolean;
}

export function TableComp({ patients, isLoading }: TableCompProps) {
  return (
    <Table className="border">
      <TableHeader className="bg-gray-400 ">
        <TableRow>
          <TableHead className="w-[100px] ">No</TableHead>
          <TableHead>NIK</TableHead>
          <TableHead>Diagnosa Masuk</TableHead>
          <TableHead>Tanggal Masuk</TableHead>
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
              <TableCell className="font-medium">{pasien.id}</TableCell>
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
