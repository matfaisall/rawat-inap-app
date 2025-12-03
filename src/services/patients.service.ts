import { MOCK_PATIENTS } from "@/constant/data-mock/patients";
import { Patient } from "@/types/patient.type";

export const getPatients = (): Promise<Patient[]> => {
  return new Promise((resolve) => {
    // biar dapat delay 500ms
    setTimeout(() => {
      resolve(MOCK_PATIENTS);
    }, 500);
  });
};
