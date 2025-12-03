"use client";

import { TableComp } from "@/components/shared/TableComp";
import { Button } from "@/components/ui/button";
// import { useAppSelector, useAppDispatch } from "@/hooks";
// import { increment } from "@/store/slices/counterSlice";
import { usePatients } from "@/hooks/usePatients";
import { Patient } from "@/types/patient.type";

export default function Home() {
  // const dispatch = useAppDispatch();
  // const value = useAppSelector((state) => state.counter.value);

  const { data: patients = [], isLoading } = usePatients();

  console.log("isloading", isLoading);

  return (
    <div className="h-[cals(100vh-3.5rem)]">
      <div className="container mx-auto h-full py-10">
        <div className="flex flex-col gap-6">
          <h1 className="text-green-400 font-semibold text-center uppercase text-2xl">
            Rawat Inap App
          </h1>
          <div className=" w-full">
            <TableComp patients={patients ?? []} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
