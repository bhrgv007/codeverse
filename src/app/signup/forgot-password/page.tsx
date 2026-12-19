import { redirect } from "next/navigation";

export default function SignupForgotPasswordRedirect() {
  redirect("/forgot-password");
}
