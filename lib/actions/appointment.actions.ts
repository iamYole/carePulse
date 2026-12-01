"use server";

import { ID, Query } from "node-appwrite";
import {
  APPOINTMENT_TABLE_ID,
  BUCKET_ID,
  DATABASE_ID,
  databse,
  ENDPOINT,
  messaging,
  PATIENT_TABLE_ID,
  PROJECT_ID,
  storage,
  tables,
  users,
} from "../appwrite.config";
import { formatDateTime, parseStringify } from "../utils";
import { Appointment } from "@/types/appwrite.types";
import { revalidatePath } from "next/cache";

export async function createAppointment(appointment: CreateAppointmentParams) {
  try {
    const newAppointment = await tables.createRow({
      databaseId: DATABASE_ID!,
      tableId: APPOINTMENT_TABLE_ID!,
      rowId: ID.unique(),
      data: {
        ...appointment,
      },
    });

    return parseStringify(newAppointment);
  } catch (error) {
    console.log(error);
  }
}

export async function getAppointment(appointmentId: string) {
  try {
    const appointment = await tables.listRows({
      databaseId: DATABASE_ID!,
      tableId: APPOINTMENT_TABLE_ID!,
      queries: [Query.equal("$id", appointmentId)],
    });

    return parseStringify(appointment.rows[0]);
  } catch (error) {
    console.log(error);
  }
}

export async function getRecentAppointments() {
  try {
    const appointments = await tables.listRows({
      databaseId: DATABASE_ID!,
      tableId: APPOINTMENT_TABLE_ID!,
      queries: [Query.orderDesc("$createdAt"), Query.select(["*", "patient.*"])],
    });

    const initialCount = {
      scheduledCount: 0,
      pendingCount: 0,
      cancelledCount: 0,
    };

    const count = (appointments.rows as unknown as Appointment[]).reduce((acc, appointment) => {
      if (appointment.status === "scheduled") {
        acc.scheduledCount += 1;
      } else if (appointment.status === "pending") {
        acc.pendingCount += 1;
      } else if (appointment.status === "cancelled") {
        acc.cancelledCount += 1;
      }

      return acc;
    }, initialCount);

    const data = {
      totalCount: appointments.total,
      ...count,
      dataRows: appointments.rows,
    };

    return parseStringify(data);
  } catch (error) {
    console.log(error);
  }
}

export async function updateAppointment({ appointmentId, userId, appointment, type }: UpdateAppointmentParams) {
  try {
    const updatedAppointment = await tables.updateRow({
      databaseId: DATABASE_ID!,
      tableId: APPOINTMENT_TABLE_ID!,
      rowId: appointmentId,
      data: appointment,
    });

    if (!updateAppointment) throw new Error("Appointment not updated");

    const smsMessage = `
    Hi, its CarePulse. 
    ${type === "schedule" ? `Your appointment has been scheduled for ${formatDateTime(appointment.schedule).dateTime} with Dr. ${appointment.primaryPhysician}` : `We regret to inform you that your appointent has been cancelled. Reason: ${appointment.cancellationReason}`}
 
    `;

    await sendSMSNotification(userId, smsMessage);

    revalidatePath("/admin");

    return parseStringify(updatedAppointment);
  } catch (error) {
    console.log(error);
  }
}

export async function sendSMSNotification(userId: string, content: string) {
  try {
    const message = await messaging.createSMS({
      messageId: ID.unique(),
      content: content,
      topics: [],
      users: [userId],
    });
    return parseStringify(message);
  } catch (error) {
    console.log(error);
  }
}
