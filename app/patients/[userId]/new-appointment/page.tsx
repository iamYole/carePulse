import AppointmentForm from "@/components/forms/AppointmentForm";
import { getPatient } from "@/lib/actions/patient.actions";
import Image from "next/image";
import Link from "next/link";
import React, { Suspense } from "react";

async function NewAppointmentContent({ params }: SearchParamProps) {
  const { userId } = await params;
  const patient = await getPatient(userId);

  if (!patient) return;

  return (
    <div className="flex h-screen max-h-screen">
      <section className="remove-scrollbar container my-auto">
        <div className="sub-container max-w-[70%] flex-1 justify-between">
          <Image src="/assets/icons/logo-full.svg" width={1000} height={1000} alt="logo" className="mb-19 h-10 w-fit" />

          <AppointmentForm type="create" userId={userId} patientId={patient.$id} />

          <p className="copyright mt-10 py-12">© 2026 CarePulse</p>
        </div>
      </section>
      <Image
        src="/assets/images/appointment-img.png"
        height={1000}
        width={1000}
        alt="appointment"
        className="side-img max-w-[30%] bg-bottom"
      />
    </div>
  );
}

function NewAppointment({ params }: SearchParamProps) {
  return (
    <Suspense fallback={<div>Loading ...</div>}>
      <NewAppointmentContent params={params} />
    </Suspense>
  );
}

export default NewAppointment;
