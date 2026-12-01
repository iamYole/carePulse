"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { Button } from "./ui/button";
import AppointmentForm from "./forms/AppointmentForm";
import { Appointment } from "@/types/appwrite.types";

function AppointmentModal({
  type,
  patientId,
  userId,
  title,
  desc,
  appointment,
}: {
  type: "schedule" | "cancel";
  patientId: string;
  userId: string;
  title: string;
  desc: string;
  appointment?: Appointment;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="ghost" className={`capitalize ${type === "schedule" ? "text-green-500" : "text-red-500"}`}>
          {type}
        </Button>
      </DialogTrigger>
      <DialogContent className="shad-dialog text-white sm:max-w-md">
        <DialogHeader className="mb-4 space-y-3 text-white">
          <DialogTitle className="capitalize">{title}</DialogTitle>
          <DialogDescription className="text-white">{desc}</DialogDescription>
        </DialogHeader>
        <AppointmentForm
          type={type}
          patientId={patientId}
          userId={userId}
          appointment={appointment}
          setOpen={setOpen}
        />
      </DialogContent>
    </Dialog>
  );
}

export default AppointmentModal;
