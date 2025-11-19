"use client";

import { signup } from "../actions";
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

export default function SignupPage() {
  const [state, formAction] = useActionState(signup, { error: "" });
  return (
    <div className="pt-18 w-full max-w-md m-auto">
      <Card>
        <CardHeader>
          <CardTitle>Signup</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction}>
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
                <FieldLabel htmlFor="password">Confirm Password:</FieldLabel>
                <Input
                  id="confirm-password"
                  name="confirm-password"
                  type="password"
                  required
                />
              </Field>
              <Field>
                <Button type="submit">Sign up</Button>
              </Field>
              <FieldError>{state?.error}</FieldError>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <div className="text-center mt-4">
        <Link className="text-sm text-gray-500 underline" href="/login">
          Already a member? Login here
        </Link>
      </div>
    </div>
  );
}
