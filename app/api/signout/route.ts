export const runtime = "edge";

import { signOutAction } from "@/app/actions/auth";


export async function POST() {
  return await signOutAction();

}
