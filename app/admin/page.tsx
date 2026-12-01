import StatCard from "@/components/StatCard";
import { columns } from "@/components/table/Columns";
import { DataTable } from "@/components/table/data-table";
import { getRecentAppointments } from "@/lib/actions/appointment.actions";
import { Appointment } from "@/types/appwrite.types";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

async function AdminDashboardContent() {
  const appointments = await getRecentAppointments();
  if (!appointments) return;

  return (
    <div className="mx-auto w-full flex max-w-7xl flex-col space-y-14">
      <header className="admin-header w-full">
        <Link href="/" className="cursor-pointer">
          <Image src="/assets/icons/logo-full.svg" height={32} width={162} alt="logo" className="h-8 w-fit" />
        </Link>
        <p className="text-16-semibold">Admin Dashboard</p>
      </header>
      <main className="admin-main">
        <section className="w-full space-y-4">
          <h1 className="header">Welcome 👋</h1>
          <p className="text-dark-700">Start the day with managing new appoitments</p>
        </section>
        <section className="admin-stat">
          <StatCard
            type="appointments"
            count={appointments.scheduledCount}
            label="Scheduled Appointment"
            icon="/assets/icons/appointments.svg"
          />
          <StatCard
            type="pending"
            count={appointments.pendingCount}
            label="Pending appointment"
            icon="/assets/icons/pending.svg"
          />
          <StatCard
            type="cancelled"
            count={appointments.cancelledCount}
            label="Cancelled Appointments"
            icon="/assets/icons/cancelled.svg"
          />
        </section>
        <DataTable columns={columns} data={appointments.dataRows as unknown as Appointment[]} />
      </main>
    </div>
  );
}

function AdminDashboard() {
  return (
    <Suspense fallback={<div>Loading ...</div>}>
      <AdminDashboardContent />
    </Suspense>
  );
}

export default AdminDashboard;
