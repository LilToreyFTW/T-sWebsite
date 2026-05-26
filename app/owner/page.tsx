import { redirect } from "next/navigation";
import { isOwnerAuthenticated } from "@/lib/owner-auth";

export default async function OwnerIndexPage() {
  if (await isOwnerAuthenticated()) {
    redirect("/owner/dashboard");
  }

  redirect("/owner/login");
}
