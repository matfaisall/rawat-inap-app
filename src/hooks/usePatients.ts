import { useQuery } from "@tanstack/react-query";
import { getPatients } from "@/services/patients.service";
import { Patient } from "@/types/patient.type";

export const usePatients = () => {
  return useQuery<Patient[]>({
    queryKey: ["patients"],
    queryFn: getPatients,
    staleTime: 1000 * 60,
  });
};
