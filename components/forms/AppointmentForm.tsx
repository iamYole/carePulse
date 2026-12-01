"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import z from "zod";
import CustomFormField, { FormFieldType } from "../CustomFormField";
import { Field, FieldGroup } from "../ui/field";
import SubmitButton from "../SubmitButton";
import { useForm } from "react-hook-form";
import { CreateAppointmentSchema, getAppointmentSchema } from "@/lib/validation";
import { Doctors } from "@/constants";
import Image from "next/image";
import { SelectItem } from "../ui/select";
import { createAppointment, updateAppointment } from "@/lib/actions/appointment.actions";
import { Appointment } from "@/types/appwrite.types";

function AppointmentForm({
  type,
  patientId,
  userId,
  appointment,
  setOpen,
}: {
  type: "create" | "cancel" | "schedule";
  patientId: string;
  userId: string;
  appointment?: Appointment;
  setOpen: (open: boolean) => void;
}) {
  const AppointmentFormValidation = getAppointmentSchema(type);

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  //   const form = useForm<z.infer<typeof AppointmentFormValidation>>
  const form = useForm<z.input<typeof AppointmentFormValidation>, unknown, z.output<typeof AppointmentFormValidation>>({
    resolver: zodResolver(AppointmentFormValidation),
    defaultValues: {
      primaryPhysician: appointment ? appointment.primaryPhysician : "",
      schedule: appointment ? new Date(appointment.schedule) : new Date(),
      reason: appointment ? appointment.reason : "",
      note: appointment ? appointment.note : "",
      cancellationReason: appointment ? appointment.cancellationReason : "",
    },
  });

  async function onSubmit(data: z.infer<typeof AppointmentFormValidation>) {
    setIsLoading(true);

    let status;
    switch (type) {
      case "schedule":
        status = "scheduled";
        break;
      case "cancel":
        status = "cancelled";
        break;
      default:
        status = "pending";
    }

    try {
      setIsLoading(false);

      if (type === "create" && patientId) {
        const appointment = {
          userId,
          patient: patientId,
          primaryPhysician: data.primaryPhysician,
          schedule: new Date(data.schedule),
          reason: data.reason!,
          status: status as Status,
          note: data.note,
        };

        const newAppointment = await createAppointment(appointment);
        setIsLoading(false);

        if (newAppointment) form.reset();
        router.push(`/patients/${userId}/new-appointment/success?appointmentId=${newAppointment?.$id}`);
      } else {
        if (!appointment) return;
        const appointmentToUpdate = {
          userId,
          appointmentId: appointment?.$id,
          appointment: {
            primaryPhysician: data.primaryPhysician,
            schedule: new Date(data.schedule),
            status: status as Status,
            cancellationReason: data.cancellationReason,
          },
          type,
        };

        const updatedAppointment = await updateAppointment(appointmentToUpdate);

        if (updatedAppointment) {
          setOpen(false);
          form.reset();
        }
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  }

  return (
    <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex-1">
      <section className="mb-12 space-y-4">
        {type === "create" && (
          <>
            <h1 className="header">New {type} Appointment</h1>
            <p className="text-dark-700">Request a new appointment in 10 secs</p>
          </>
        )}

        {/* <h1 className="header">{type === "create" ? "New Appointment 📆" : "Cancel Appointment 🙈"}</h1>
        <p className="text-dark-700">
          {type === "create" ? "Request a new appointment in 10 secs" : "Canel your appointment"}
        </p> */}
      </section>

      <FieldGroup>
        {type !== "cancel" && (
          <>
            <CustomFormField
              fieldType={FormFieldType.SELECT}
              control={form.control}
              name="primaryPhysician"
              label="Select a Doctor"
              autoComlete="off"
            >
              {Doctors.map((doctor) => (
                <SelectItem key={doctor.name} value={doctor.name}>
                  <div className="flex cursor-pointer items-center gap-2">
                    <Image
                      src={doctor.image}
                      width={32}
                      height={32}
                      alt="dotor"
                      className="rounded-full border border-dark-500"
                    />
                    <p>{doctor.name}</p>
                  </div>
                </SelectItem>
              ))}
            </CustomFormField>
            <CustomFormField
              fieldType={FormFieldType.DATE_PICKER}
              control={form.control}
              name="schedule"
              label="Expected Appointment Date"
              showTimeSelect
              dateFormat="dd/MM/yyyy - h:mm aa"
            />

            <div className="flex flex-col gap-6 xl:flex-row">
              <CustomFormField
                control={form.control}
                fieldType={FormFieldType.TEXTAREA}
                name="reason"
                label="Reason for appointment"
                placeholder="Please provide a detailed reason for your appointment"
                autoComlete="off"
              />
              <CustomFormField
                control={form.control}
                fieldType={FormFieldType.TEXTAREA}
                name="note"
                label="Notes"
                placeholder="Please provide any additional information including any special request"
                autoComlete="off"
              />
            </div>
          </>
        )}
        {type === "cancel" && (
          <>
            <CustomFormField
              control={form.control}
              fieldType={FormFieldType.TEXTAREA}
              name="cancellationReason"
              label="Reason for Cancellation"
              placeholder="Please provide reason for cancellation"
              autoComlete="off"
            />
          </>
        )}
      </FieldGroup>
      <Field orientation="horizontal">
        <SubmitButton
          isLoading={isLoading}
          className={`${type === "cancel" ? "shad-danger-btn" : "shad-primary-btn"} w-full`}
        >
          {type !== "cancel" ? "Schedule Appointment" : "Cancel Appointment"}
        </SubmitButton>
      </Field>
    </form>
  );
}

export default AppointmentForm;
