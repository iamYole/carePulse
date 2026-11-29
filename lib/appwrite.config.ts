import * as sdk from "node-appwrite";

export const {
  NEXT_PUBLI_BUCKET_ID: BUCKET_ID,
  APP_WRITE_PROJECT_ID: PROJECT_ID,
  NEXT_PUBLIC_APP_WRITE_API_ENDPOINT: ENDPOINT,
  APP_WRTIE_API_SECRET,
  DATABASE_ID,
  PATIENT_TABLE_ID,
  DOCTOR_TABLE_ID,
  APPOINTMENT_TABLE_ID,
} = process.env;

const client = new sdk.Client();
client.setEndpoint(ENDPOINT!).setProject(PROJECT_ID!).setKey(APP_WRTIE_API_SECRET!);

export const databse = new sdk.Databases(client);
export const tables = new sdk.TablesDB(client);
export const storage = new sdk.Storage(client);
export const users = new sdk.Users(client);
export const messaging = new sdk.Messaging(client);
