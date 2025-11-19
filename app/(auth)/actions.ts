"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
export async function login(_: unknown, formData: FormData) {
  const supabase = await createClient();
  //TODO: Validate inputs
  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };
  const { error } = await supabase.auth.signInWithPassword(data);
  if (error) {
    return { error: error.message };
  }
  revalidatePath("/", "layout");
  const redirectTo = (formData.get("redirect") as string) || "/dashboard";
  redirect(redirectTo);
}
export async function signup(_: unknown, formData: FormData) {
  const supabase = await createClient();
  //TODO: Validate inputs
  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };
  const { error } = await supabase.auth.signUp(data);
  if (error) {
    return { error: error.message };
  }
  revalidatePath("/", "layout");
  redirect("/dashboard");
}
