"use server";

import { Query, ID } from "node-appwrite";
import {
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
import { InputFile } from "node-appwrite/file";
import { Appointment } from "@/types/appwrite.types";

// Create an App Auth User
export async function createUser(user: CreateUserParams) {
  try {
    const newUser = await users.create({
      userId: ID.unique(),
      email: user.email,
      phone: user.phone,
      password: undefined,
      name: user.name,
    });

    return parseStringify(newUser);
  } catch (error: unknown) {
    if (error instanceof Error && "code" in error && error.code === 409) {
      const document = await users.list({ queries: [Query.equal("email", user.email)] });
      return parseStringify(document?.users[0]);
    }
  }
}

export async function getUser(userId: string) {
  try {
    const user = await users.get({ userId: userId });
    return parseStringify(user);
  } catch (error) {
    console.log(error);
  }
}

export async function registerPatient({ identificationDocument, ...patient }: RegisterUserParams) {
  try {
    let file;

    if (identificationDocument) {
      const blob = identificationDocument.get("blobFile") as Blob;
      const fileName = identificationDocument.get("fileName") as string;
      const buffer = Buffer.from(await blob.arrayBuffer());
      const inputFile = InputFile.fromBuffer(buffer, fileName);

      file = await storage.createFile({
        bucketId: BUCKET_ID!,
        fileId: ID.unique(),
        file: inputFile,
      });
    }
    const newPatient = await tables.createRow({
      databaseId: DATABASE_ID!,
      tableId: PATIENT_TABLE_ID!,
      rowId: ID.unique(),
      data: {
        identificationDocumentId: file?.$id || null,
        identificationDocumentUrl: file?.$id
          ? `${ENDPOINT}/storage/buckets/${BUCKET_ID}/files/${file?.$id}/view?project=${PROJECT_ID}`
          : null,
        ...patient,
      },
    });

    return parseStringify(newPatient);
  } catch (error) {
    console.log(error);
  }
}

export async function getPatient(userId: string) {
  try {
    const patient = await tables.listRows({
      databaseId: DATABASE_ID!,
      tableId: PATIENT_TABLE_ID!,
      queries: [Query.equal("userId", userId)],
    });
    return parseStringify(patient.rows[0]);
  } catch (error) {
    console.log(error);
  }
}
