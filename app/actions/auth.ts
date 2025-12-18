"use server"

import {createClient} from "@/utils/supabase/server";
import { encodedRedirect } from "@/lib/utils";
import {redirect} from "next/navigation"
import {headers} from "next/headers";

export const signInAction = async (formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const supabase = await createClient();

    //const { data: signInData, error } = await supabase.auth.signInWithPassword({
    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        return encodedRedirect("error", "/login", error.message);
    }
    // else {
    //     const { data: userData } = await supabase.from("users").select("*").eq("user_id", signInData.user?.id);
    //     if (userData && userData[0]?.client_name) {
    //         return redirect("/dashboard/financiera/facturas");
    //     }
    // }
    return redirect("/dashboard");
};

export const signOutAction = async () => {
    const supabase = await createClient();
    await supabase.auth.signOut();
    return redirect("/");
};

export const forgotPasswordAction = async (formData: FormData) => {
    const email = formData.get("email")?.toString();
    const supabase = await createClient();
    const origin = (await headers()).get("origin");
    const callbackUrl = formData.get("callbackUrl")?.toString();

    if (!email) {
        return encodedRedirect("error", "/reset", "Email is required");
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/auth/callback?redirect_to=/new-password`,
    });

    if (error) {
        console.error(error.message);
        return encodedRedirect("error", "/reset", "Could not reset password");
    }

    if (callbackUrl) {
        return redirect(callbackUrl);
    }

    return encodedRedirect(
        "success",
        "/reset",
        "Check your email for a link to reset your password."
    );
};

export const resetPasswordAction = async (formData: FormData) => {
    const supabase = await createClient();

    const password = formData.get("password")?.toString();
    const confirmPassword = formData.get("confirmPassword")?.toString();

    if (!password || !confirmPassword) {
        return encodedRedirect(
            "error",
            "/new-password",
            "Password and confirm password are required"
        );
    }

    if (password !== confirmPassword) {
        return encodedRedirect(
            "error",
            "/new-password",
            "Passwords do not match"
        );
    }

    const { error } = await supabase.auth.updateUser({
        password: password,
    });

    if (error) {
        return encodedRedirect(
            "error",
            "/new-password",
            "Password update failed"
        );
    }

    return encodedRedirect("success", "/login", "Password updated");
};
