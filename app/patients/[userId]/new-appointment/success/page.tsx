import { Doctors } from "@/constants";
import { Button } from "@/components/ui/button";
import { getAppointment } from "@/lib/actions/appointment.actions";
import { formatDateTime } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

async function SuccessContent({ params, searchParams }: SearchParamProps) {
  const { userId } = await params;
  const param = await searchParams;
  const appointmentId = param?.appointmentId;

  if (typeof appointmentId !== "string") return;
  const appointment = await getAppointment(appointmentId);
  if (!appointment) return;
  const doctor = Doctors.find((doc) => doc.name === appointment?.primaryPhysician);
  if (!doctor) return;

  return (
    <div className="flex h-screen max-h-screen px-[5%]">
      <div className="success-img">
        <Link href="/">
          <Image src="/assets/icons/logo-full.svg" height={1000} width={1000} alt="logo" className="w-fit h-10" />
        </Link>
        <section className="flex flex-col items-center">
          <Image src="/assets/gifs/success.gif" height={300} width={300} alt="success" />
          <h2 className="header mb-6 max-w-150 text-center">
            Your <span className="text-green-500">requested appointment</span> has been submitted!
          </h2>
          <p>We&apos;ll be in touch shortly to confirm your appointment</p>
        </section>

        <section className="request-details">
          <p>Requested appointment details with:</p>
          <div className="flex items-center gap-3">
            <Image src={doctor.image} width={100} height={100} alt="doctor" className="size-6" />
            <p className="whitespace-nowrap">Dr. {doctor.name}</p>
          </div>
          <div className="flex gap-2">
            <Image src="/assets/icons/calendar.svg" height={24} width={24} alt="calandar" />
            <p>{formatDateTime(appointment.schedule).dateTime}</p>
          </div>
        </section>

        <Link href={`/patients/${userId}/new-appointment`}>
          <Button className="shad-primary-btn">New Appointment</Button>
        </Link>
        <p className="copyright mt-2 py-6">© 2026 CarePulse</p>
      </div>
    </div>
  );
}
function Success({ params, searchParams }: SearchParamProps) {
  return (
    <Suspense fallback={<div>Loading ..</div>}>
      <SuccessContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

export default Success;
