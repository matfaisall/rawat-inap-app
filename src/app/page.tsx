"use client";

import React from "react";
import { TableComp } from "@/components/shared/TableComp";
import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { useAppSelector, useAppDispatch } from "@/hooks";
// import { increment } from "@/store/slices/counterSlice";
import { usePatients } from "@/hooks/usePatients";
// import { Patient } from "@/types/patient.type";
import { Pagination } from "@/components/shared/TablePagination";
import { SortKey, SortDirection } from "@/types/table.type";

const PAGE_SIZE: number = 5;
export default function Home() {
  // const dispatch = useAppDispatch();
  // const value = useAppSelector((state) => state.counter.value);
  const [search, setSearch] = React.useState("");
  const [sortKey, setSortKey] = React.useState<SortKey>("nama");
  const [sortDirection, setSortDirection] =
    React.useState<SortDirection>("asc");
  const [currentPage, setCurrentPage] = React.useState(1);

  const { data: patients = [], isLoading } = usePatients();

  console.log("isloading", isLoading);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      // balikin ke semula
      setSortKey(key);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  const filteredPatients = React.useMemo(() => {
    if (!search.trim()) return patients;

    const querySearch = search.toLowerCase();
    return patients.filter((p) => {
      return (
        p.nama.toLowerCase().includes(querySearch) ||
        p.nik.toLowerCase().includes(querySearch)
      );
    });
  }, [patients, search]);

  // console.log("filtered", filteredPatients);
  const sortedPatients = React.useMemo(() => {
    const copied = [...filteredPatients];

    copied.sort((a, b) => {
      let aVal: string = "";
      let bVal: string = "";

      if (sortKey === "nama") {
        aVal = a.nama.toLowerCase();
        bVal = b.nama.toLowerCase();
      } else if (sortKey === "tgl_masuk") {
        aVal = a.tgl_masuk;
        bVal = b.tgl_masuk;
      }

      if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return copied;
  }, [filteredPatients, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(sortedPatients.length / PAGE_SIZE));

  const paginatedPatients = React.useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return sortedPatients.slice(start, start + PAGE_SIZE);
  }, [sortedPatients, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="h-[cals(100vh-3.5rem)]">
      <div className="container mx-auto h-full py-10">
        <div className="flex flex-col gap-6">
          <h1 className="text-green-400 font-semibold text-center uppercase text-2xl">
            Rawat Inap App
          </h1>
          <div className="w-full flex flex-col gap-6">
            <Input
              className="w-62"
              placeholder="Search by Name or NIK"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <TableComp
              patients={paginatedPatients ?? []}
              isLoading={isLoading}
              sortDirection={sortDirection}
              onSort={handleSort}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
