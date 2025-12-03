"use client";
import { Card } from "@/components/ui/card";
import React from "react";
import z from "zod";
import PatientForm from "@/app/form-pasien/components/form";

// zod schema
const formSchema = z.object({
  nama: z.string().min(3),
  nik: z.string().min(10, "Nik harus minimal 10 karakter"),
  diagnosa_masuk: z.string().min(3),
  tgl_masuk: z.string().min(10),
  dokter_pj: z.string().min(3),
  ruangan: z.string().min(3),
});

export type FormValues = z.infer<typeof formSchema>;

const PatientFormulirPage = () => {
  const [formData, setFormData] = React.useState<FormValues>({
    nama: "",
    nik: "",
    diagnosa_masuk: "",
    tgl_masuk: "",
    dokter_pj: "",
    ruangan: "",
  });

  const [errors, setErrors] = React.useState<
    Partial<Record<keyof FormValues, string>>
  >({});

  console.log("error", errors);

  // handle change
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // handle submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const result = formSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormValues, string>> = {};
      console.log("result", result);
      result.error.issues.forEach((err) => {
        const field = err.path[0] as keyof FormValues;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    console.log("ini data submit", formData);

    // disini bisa terreset apabila success
  };

  return (
    <div className="h-[cals(100vh-3.5rem)]">
      <div className="container mx-auto h-full py-10">
        <div className="flex flex-col gap-6">
          <h1 className="text-green-400 font-semibold text-center uppercase text-2xl">
            Formulir Pasien Masuk
          </h1>
          <div className="flex flex-col items-center">
            <div className=" w-md">
              <Card className="p-4">
                <PatientForm
                  formData={formData}
                  errors={errors}
                  setFormData={setFormData}
                  onChange={handleChange}
                  handleSubmit={handleSubmit}
                />
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientFormulirPage;
