"use client";
import { login } from "../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
} from "@/components/ui/field";
import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [state, formAction] = useActionState(login, { error: "" });
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/dashboard";

  return (
    <div className="pt-18 w-full max-w-md m-auto">
      <Card>
        <CardHeader>
          <CardTitle>Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction}>
            <input type="hidden" name="redirect" value={redirectTo} />
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email:</FieldLabel>
                <Input id="email" name="email" type="email" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password:</FieldLabel>
                <Input id="password" name="password" type="password" required />
              </Field>
              <Field>
                <Button type="submit">Log in</Button>
              </Field>
              <FieldError>{state?.error}</FieldError>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <div className="text-center mt-4">
        <Link className="text-sm text-gray-500 underline" href="/signup">
          Not a member yet? Sign up here
        </Link>
      </div>
    </div>
  );
}
