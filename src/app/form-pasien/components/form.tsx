"use client";
import React from "react";

import { Input } from "@/components/ui/input";

import { FormValues } from "@/app/form-pasien/page";
import { Button } from "@/components/ui/button";

interface PatientFormProps {
  formData: FormValues;
  setFormData: (data: FormValues) => void;
  errors: Partial<Record<keyof FormValues, string>>;
  handleSubmit: (event: React.FormEvent) => void;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const PatientForm = ({
  formData,
  errors,
  onChange,
  handleSubmit,
}: PatientFormProps) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <Input
          id="nama"
          name="nama"
          placeholder="Name"
          value={formData.nama}
          onChange={onChange}
        />
        {errors.nama && <p className="text-red-500 text-xs">{errors.nama}</p>}
      </div>
      <div className="space-y-1">
        <Input
          id="nik"
          name="nik"
          placeholder="NIK"
          value={formData.nik}
          onChange={onChange}
        />
        {errors.nik && <p className="text-red-500 text-xs">{errors.nik}</p>}
      </div>
      <div className="space-y-1">
        <Input
          id="diagnosa_masuk"
          name="diagnosa_masuk"
          placeholder="Diagnosa Masuk"
          value={formData.diagnosa_masuk}
          onChange={onChange}
        />
        {errors.diagnosa_masuk && (
          <p className="text-red-500 text-xs">{errors.diagnosa_masuk}</p>
        )}
      </div>

      <div className="space-y-1">
        {/* ini nanti di gani date picker */}
        <Input
          id="tgl_masuk"
          name="tgl_masuk"
          placeholder="Tanggal Masuk"
          value={formData.tgl_masuk}
          onChange={onChange}
        />
        {errors.tgl_masuk && (
          <p className="text-red-500 text-xs">{errors.tgl_masuk}</p>
        )}
      </div>
      <div className="space-y-1">
        <Input
          id="dokter_pj"
          name="dokter_pj"
          placeholder="Dokter PJ"
          value={formData.dokter_pj}
          onChange={onChange}
        />
        {errors.dokter_pj && (
          <p className="text-red-500 text-xs">{errors.dokter_pj}</p>
        )}
      </div>
      <div className="space-y-1">
        <Input
          id="ruangan"
          name="ruangan"
          placeholder="Ruangan"
          value={formData.ruangan}
          onChange={onChange}
        />
        {errors.ruangan && (
          <p className="text-red-500 text-xs">{errors.ruangan}</p>
        )}
      </div>
      <Button
        type="submit"
        className="w-full bg-green-400 text-white hover:bg-green-800"
      >
        Submit
      </Button>
    </form>
  );
};

export default PatientForm;
