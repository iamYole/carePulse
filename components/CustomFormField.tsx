import "react-phone-number-input/style.css";
import "react-datepicker/dist/react-datepicker.css";

import PhoneInput from "react-phone-number-input";
import DatePicker from "react-datepicker";

import React, { ReactNode, useState } from "react";
import { FieldError, FieldGroup, FieldLabel, Field } from "./ui/field";
import { Control, Controller, ControllerRenderProps, FieldPath, FieldValues } from "react-hook-form";
import { Input } from "./ui/input";
import { string, ZodE164 } from "zod";
import Image from "next/image";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";

export enum FormFieldType {
  INPUT = "input",
  CHECKBOX = "checkbox",
  TEXTAREA = "textarea",
  PHONE_INPUT = "phoneinut",
  SELECT = "select",
  DATE_PICKER = "datepicker",
  SKELETON = "skeleton",
}

interface CustomProps<T extends FieldValues> {
  control: Control<T>;
  fieldType?: FormFieldType;
  name: FieldPath<T>;
  label?: string;
  placeholder?: string;
  description?: string;
  iconSrc?: string;
  iconAlt?: string;
  disabled?: boolean;
  dateFormat?: string;
  showTimeSelect?: boolean;
  children?: ReactNode;
  autoComlete?: "off" | "on";
  value?: string;

  renderSkeleton?: (field: ControllerRenderProps<T>) => ReactNode;
}

function RenderField<T extends FieldValues>({
  props,
  field,
}: {
  props: CustomProps<T>;
  field: ControllerRenderProps<T>;
}) {
  switch (props.fieldType) {
    case FormFieldType.INPUT:
      return (
        <div className="flex rounded-md border border-dark-500 bg-dark-400">
          {props.iconSrc && (
            <Image src={props.iconSrc} width={24} height={24} alt={props.iconAlt || "icon"} className="ml-2" />
          )}
          <Input
            {...field}
            // id="form-rhf-demo-title"
            placeholder={props.placeholder}
            autoComplete={props.autoComlete}
            className="shadow-input border-0"
            value={props.value}
          />
        </div>
      );
    case FormFieldType.PHONE_INPUT:
      return (
        <PhoneInput
          defaultCountry="US"
          placeholder={props.placeholder}
          international
          withCountryCallingCode
          useNationalFormatForDefaultCountryValue
          value={field.value}
          onChange={field.onChange}
          className="input-phone"
        />
      );
    case FormFieldType.DATE_PICKER:
      return (
        <div className="flex rounded-md border border-dark-500 bg-dark-400">
          <Image src="/assets/icons/calendar.svg" width={24} height={24} alt="calendar" className="ml-2" />
          <DatePicker
            selected={field.value}
            onChange={(date: Date | null) => field.onChange(date)}
            showTimeSelect={props.showTimeSelect ?? false}
            dateFormat={props.dateFormat ?? "dd/MM/YYY"}
            timeInputLabel="Time:"
            wrapperClassName="date-picker"
          />
        </div>
      );
    case FormFieldType.SKELETON:
      return props.renderSkeleton ? props.renderSkeleton(field) : null;
    case FormFieldType.TEXTAREA:
      return (
        <div className="flex rounded-md border border-dark-500 bg-dark-400">
          {props.iconSrc && (
            <Image src={props.iconSrc} width={24} height={24} alt={props.iconAlt || "icon"} className="ml-2" />
          )}
          <Textarea
            {...field}
            // id="form-rhf-demo-title"
            placeholder={props.placeholder}
            autoComplete={props.autoComlete}
            className="shadow-textArea border-0"
          />
        </div>
      );
    case FormFieldType.SELECT:
      return (
        <Field>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <Field>
              <SelectTrigger className="shad-select-trigger text-white">
                <SelectValue placeholder={props.placeholder} />
              </SelectTrigger>
            </Field>
            <SelectContent className="shad-select-content">{props.children}</SelectContent>
          </Select>
        </Field>
      );
    case FormFieldType.CHECKBOX:
      return (
        <Field>
          <div className="flex items-center gap-4">
            <Checkbox id={props.name} checked={field.value} onCheckedChange={field.onChange} />
            <label htmlFor={props.name} className="checkbox-label">
              {props.label}
            </label>
          </div>
        </Field>
      );

    default:
      return null;
  }
}

function CustomFormField<T extends FieldValues>(props: CustomProps<T>) {
  const {
    control,
    name,
    label,
    placeholder,
    description,
    iconSrc,
    iconAlt,
    disabled,
    autoComlete = "off",
    fieldType = FormFieldType.INPUT,
  } = props;
  return (
    <FieldGroup>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="flex-1">
            {fieldType !== FormFieldType.CHECKBOX && label && (
              <FieldLabel htmlFor="form-rhf-demo-title">{label}</FieldLabel>
            )}
            <RenderField field={field} props={{ ...props, fieldType }} />

            {/* <FieldLabel htmlFor="form-rhf-demo-title">Bug Title</FieldLabel>
            <Input
              {...field}
              id="form-rhf-demo-title"
              aria-invalid={fieldState.invalid}
              placeholder="Login button not working on mobile"
              autoComplete="off"
            /> */}
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
    </FieldGroup>
  );
}

export default CustomFormField;
