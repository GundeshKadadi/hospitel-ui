"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { apiUrl } from "@/lib/api";

const patientSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name is required"),

  lastName: z
    .string()
    .min(1, "Last name is required"),

  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required"),

  gender: z
    .string()
    .min(1, "Please select gender"),

  bloodGroup: z.string(),

  phone: z
    .string()
    .regex(
      /^[6-9]\d{9}$/,
      "Enter a valid 10-digit mobile number",
    ),

  email: z
    .string()
    .email("Enter a valid email")
    .or(z.literal("")),

  emergencyName: z
    .string()
    .min(2, "Emergency contact name is required"),

  emergencyPhone: z
    .string()
    .regex(
      /^[6-9]\d{9}$/,
      "Enter a valid emergency contact number",
    ),

  emergencyRelation: z
    .string()
    .min(1, "Please select relationship"),

  address: z
    .string()
    .min(5, "Address is required"),

  city: z
    .string()
    .min(2, "City is required"),

  state: z
    .string()
    .min(2, "State is required"),

  pincode: z
    .string()
    .regex(
      /^\d{6}$/,
      "Enter a valid 6-digit pincode",
    ),

  allergies: z.string(),

  notes: z.string(),
});

type PatientFormData = z.infer<typeof patientSchema>;

export default function PatientForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),

    defaultValues: {
      bloodGroup: "",
      email: "",
      allergies: "",
      notes: "",
    },
  });


    async function onSubmit(data: PatientFormData) {
        try {
            const response = await fetch(apiUrl("/patients"), {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                firstName: data.firstName.trim(),
                lastName: data.lastName.trim(),
                dateOfBirth: data.dateOfBirth,
                gender: data.gender,
                bloodGroup: data.bloodGroup || null,
                phone: data.phone,
                email: data.email || null,
                address: data.address,
                emergencyName: data.emergencyName,
                emergencyPhone: data.emergencyPhone,
                emergencyRelation: data.emergencyRelation,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
                allergies: data.allergies || null,
                notes: data.notes || null,
            }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Unable to register patient.",
            );
            }

            alert(
            `Patient registered successfully!\nPatient ID: ${result.data.patientNumber}`,
            );

            router.push("/patients");
            router.refresh();
        } catch (error) {
            console.error("Patient registration failed:", error);

            alert(
            error instanceof Error
                ? error.message
                : "Unable to register patient. Please try again.",
            );
        }
    }


  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {/* Personal Information */}
      <FormSection
        title="Personal Information"
        description="Basic patient identification details."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            label="First Name"
            required
            error={errors.firstName?.message}
          >
            <Input
              {...register("firstName")}
              placeholder="Enter first name"
              className={inputClass(
                !!errors.firstName,
              )}
            />
          </FormField>

          <FormField
            label="Last Name"
            required
            error={errors.lastName?.message}
          >
            <Input
              {...register("lastName")}
              placeholder="Enter last name"
              className={inputClass(
                !!errors.lastName,
              )}
            />
          </FormField>

          <FormField
            label="Date of Birth"
            required
            error={errors.dateOfBirth?.message}
          >
            <Input
              type="date"
              {...register("dateOfBirth")}
              className={inputClass(
                !!errors.dateOfBirth,
              )}
            />
          </FormField>

          <FormField
            label="Gender"
            required
            error={errors.gender?.message}
          >
            <NativeSelect
              {...register("gender")}
              className={inputClass(
                !!errors.gender,
              )}
            >
              <option value="">
                Select gender
              </option>

              <option value="MALE">
                Male
              </option>

              <option value="FEMALE">
                Female
              </option>

              <option value="OTHER">
                Other
              </option>
            </NativeSelect>
          </FormField>

          <FormField
            label="Blood Group"
            error={errors.bloodGroup?.message}
          >
            <NativeSelect
              {...register("bloodGroup")}
              className={inputClass(
                !!errors.bloodGroup,
              )}
            >
              <option value="">
                Select blood group
              </option>

              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </NativeSelect>
          </FormField>
        </div>
      </FormSection>

      {/* Contact */}
      <FormSection
        title="Contact Information"
        description="Patient contact information."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            label="Mobile Number"
            required
            error={errors.phone?.message}
          >
            <Input
              type="tel"
              maxLength={10}
              {...register("phone")}
              placeholder="10-digit mobile number"
              className={inputClass(
                !!errors.phone,
              )}
            />
          </FormField>

          <FormField
            label="Email Address"
            error={errors.email?.message}
          >
            <Input
              type="email"
              {...register("email")}
              placeholder="patient@example.com"
              className={inputClass(
                !!errors.email,
              )}
            />
          </FormField>
        </div>
      </FormSection>

      {/* Emergency Contact */}
      <FormSection
        title="Emergency Contact"
        description="Person to contact during an emergency."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <FormField
            label="Contact Name"
            required
            error={errors.emergencyName?.message}
          >
            <Input
              {...register("emergencyName")}
              placeholder="Full name"
              className={inputClass(
                !!errors.emergencyName,
              )}
            />
          </FormField>

          <FormField
            label="Relationship"
            required
            error={errors.emergencyRelation?.message}
          >
            <NativeSelect
              {...register("emergencyRelation")}
              className={inputClass(
                !!errors.emergencyRelation,
              )}
            >
              <option value="">
                Select relationship
              </option>

              <option value="SPOUSE">
                Spouse
              </option>

              <option value="PARENT">
                Parent
              </option>

              <option value="CHILD">
                Child
              </option>

              <option value="SIBLING">
                Sibling
              </option>

              <option value="OTHER">
                Other
              </option>
            </NativeSelect>
          </FormField>

          <FormField
            label="Mobile Number"
            required
            error={errors.emergencyPhone?.message}
          >
            <Input
              type="tel"
              maxLength={10}
              {...register("emergencyPhone")}
              placeholder="10-digit mobile"
              className={inputClass(
                !!errors.emergencyPhone,
              )}
            />
          </FormField>
        </div>
      </FormSection>

      {/* Address */}
      <FormSection
        title="Address"
        description="Patient residential address."
      >
        <div className="space-y-5">
          <FormField
            label="Address"
            required
            error={errors.address?.message}
          >
            <Textarea
              {...register("address")}
              rows={3}
              placeholder="House / Flat number, street, locality"
              className={`${inputClass(
                !!errors.address,
              )} h-auto py-3`}
            />
          </FormField>

          <div className="grid gap-5 md:grid-cols-3">
            <FormField
              label="City"
              required
              error={errors.city?.message}
            >
              <Input
                {...register("city")}
                placeholder="City"
                className={inputClass(
                  !!errors.city,
                )}
              />
            </FormField>

            <FormField
              label="State"
              required
              error={errors.state?.message}
            >
              <Input
                {...register("state")}
                placeholder="State"
                className={inputClass(
                  !!errors.state,
                )}
              />
            </FormField>

            <FormField
              label="Pincode"
              required
              error={errors.pincode?.message}
            >
              <Input
                maxLength={6}
                {...register("pincode")}
                placeholder="560001"
                className={inputClass(
                  !!errors.pincode,
                )}
              />
            </FormField>
          </div>
        </div>
      </FormSection>

      {/* Medical */}
      <FormSection
        title="Medical Information"
        description="Important information for clinical staff."
      >
        <div className="space-y-5">
          <FormField
            label="Known Allergies"
            error={errors.allergies?.message}
          >
            <Textarea
              {...register("allergies")}
              rows={3}
              placeholder="Enter known allergies or write 'None'"
              className={`${inputClass(
                !!errors.allergies,
              )} h-auto py-3`}
            />
          </FormField>

          <FormField
            label="Additional Notes"
            error={errors.notes?.message}
          >
            <Textarea
              {...register("notes")}
              rows={3}
              placeholder="Additional patient information"
              className={`${inputClass(
                !!errors.notes,
              )} h-auto py-3`}
            />
          </FormField>
        </div>
      </FormSection>

      {/* Actions */}
      <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row">
        <Button
          type="button"
          onClick={() => router.back()}
          variant="outline"
          className="h-11 gap-2 px-5 text-sm font-semibold"
        >
          <ArrowLeft size={17} />
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 gap-2 px-5 text-sm font-semibold"
        >
          <Save size={17} />

          {isSubmitting
            ? "Registering..."
            : "Register Patient"}
        </Button>
      </div>
    </form>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="font-semibold text-slate-900">
          {title}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      </div>

      <div className="p-5">{children}</div>
    </section>
  );
}

function FormField({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>

      {children}

      {error && (
        <p className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `h-11 w-full rounded-lg border ${
    hasError
      ? "border-red-300"
      : "border-slate-200"
  } bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500`;
}