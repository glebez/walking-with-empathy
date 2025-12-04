"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";
import { createClient } from "@/utils/supabase/server";

const MINIMUM_PASSWORD_LENGTH = 6;

const loginFormSchema = z.object({
  email: z.email(),
  password: z.string(),
});

const signupFormSchema = z
  .object({
    email: z.email(),
    password: z.string().min(MINIMUM_PASSWORD_LENGTH),
    confirmPassword: z.string(),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: "Confirm password does not match",
    path: ["confirmPassword"],
    when(payload) {
      console.log({ payload });
      return signupFormSchema
        .pick({ password: true, confirmPassword: true })
        .safeParse(payload.value).success;
    },
  });

export async function login(_: unknown, formData: FormData) {
  const supabase = await createClient();
  const loginFormData = Object.fromEntries(formData);
  const validatedLoginFromData = loginFormSchema.safeParse(loginFormData);

  if (!validatedLoginFromData.success) {
    const { formErrors, fieldErrors } = z.flattenError(
      validatedLoginFromData.error,
    );

    return {
      email: loginFormData.email,
      errors: {
        form: formErrors,
        email: fieldErrors?.email,
        password: fieldErrors?.password,
      },
    };
  }
  const data = {
    email: loginFormData.email?.toString(),
    password: loginFormData.password?.toString(),
  };
  const { error } = await supabase.auth.signInWithPassword(data);
  if (error) {
    if (error) {
      return {
        email: loginFormData.email,
        errors: { form: [error.message] },
      };
    }
  }
  revalidatePath("/", "layout");
  const redirectTo = loginFormData.redirect?.toString() || "/dashboard";
  redirect(redirectTo);
}
export async function signup(_: unknown, formData: FormData) {
  const supabase = await createClient();
  const signupFormData = Object.fromEntries(formData);
  const validatedSignupFromData = signupFormSchema.safeParse(signupFormData);

  if (!validatedSignupFromData.success) {
    const { formErrors, fieldErrors } = z.flattenError(
      validatedSignupFromData.error,
    );

    return {
      email: signupFormData.email,
      errors: {
        form: formErrors,
        email: fieldErrors?.email,
        password: fieldErrors?.password,
        confirmPassword: fieldErrors?.confirmPassword,
      },
    };
  }

  const data = {
    email: signupFormData.email?.toString(),
    password: signupFormData.password?.toString(),
  };
  const { error } = await supabase.auth.signUp(data);
  if (error) {
    return {
      email: signupFormData.email,
      errors: { form: [error.message] },
    };
  }
  revalidatePath("/", "layout");
  redirect("/dashboard");
}
