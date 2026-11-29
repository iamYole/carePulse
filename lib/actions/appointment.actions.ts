"use server";

import { ID, Query } from "node-appwrite";
import {
  APPOINTMENT_TABLE_ID,
  BUCKET_ID,
  DATABASE_ID,
  databse,
  ENDPOINT,
  PATIENT_TABLE_ID,
  PROJECT_ID,
  storage,
  tables,
  users,
} from "../appwrite.config";
import { parseStringify } from "../utils";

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
