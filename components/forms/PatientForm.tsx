"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import * as z from "zod";
import CustomFormField, { FormFieldType } from "../CustomFormField";
import SubmitButton from "../SubmitButton";
import { useState } from "react";
import { UserFormValidation } from "@/lib/validation";
import { useRouter } from "next/navigation";
import { createUser } from "@/lib/actions/patient.actions";

function PatientForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof UserFormValidation>>({
    resolver: zodResolver(UserFormValidation),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  async function onSubmit({ name, email, phone }: z.infer<typeof UserFormValidation>) {
    setIsLoading(true);
    try {
      const userData = { name, email, phone };
      const user = await createUser(userData);

      if (user) router.push(`/patients/${user.$id}/register`);

      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  }

  return (
    <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex-1">
      <section className="mb-12 space-y-4">
        <h1 className="header">Hi there 👋</h1>
        <p className="text-dark-700">Schedule your first appointment now</p>
      </section>
      <FieldGroup>
        <CustomFormField
          control={form.control}
          name="name"
          label="Full Name"
          placeholder="ex. Jone Doe"
          iconSrc="/assets/icons/user.svg"
          iconAlt="user"
          autoComlete="off"
        />
        <CustomFormField
          control={form.control}
          name="email"
          label="Email Address"
          placeholder="ex. mail@sample.com"
          iconSrc="/assets/icons/email.svg"
          iconAlt="email"
          autoComlete="off"
        />
        <CustomFormField
          control={form.control}
          name="phone"
          label="Phone Number"
          description="desc"
          placeholder="ex. +234 80 000 0000"
          autoComlete="off"
          fieldType={FormFieldType.PHONE_INPUT}
        />
      </FieldGroup>
      <Field orientation="horizontal">
        {/* <Button type="button" variant="outline" onClick={() => form.reset()}>
          Reset
          </Button> */}
        {/* <Button type="submit" form="form-rhf-demo">
          Submit
        </Button> */}
        <SubmitButton isLoading={isLoading}>Get Started</SubmitButton>
      </Field>
    </form>
  );
}

export default PatientForm;
