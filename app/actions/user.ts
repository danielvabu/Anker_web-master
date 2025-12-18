import { createClient as createSupabaseClient } from '@supabase/supabase-js';

const supabaseAdmin = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function changePassword(id: string, newPassword: string): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
        if (!id || !newPassword) {
            return { success: false, error: "ID and new password are required." };
        }

        const { error } = await supabaseAdmin.auth.admin.updateUserById(id, {
            password: newPassword,
        });

        if (error) {
            console.error("Error updating user password:", error);
            return { success: false, error: error.message };
        }

        return { success: true, message: "Password updated successfully." };
    } catch (error) {
        console.error("Unexpected error in changePassword:", error);
        return { success: false, error: "An unexpected error occurred while changing the password." };
    }

}

export async function deleteClient(id: string): Promise<{ success: boolean; message?: string; error?: string }> {
    try {

        const { error } = await supabaseAdmin.auth.admin.deleteUser(id);

        if (error) {
            console.error("Error deleting user:", error);
            return { success: false, error: error.message };
        }

        return { success: true, message: "User deleted successfully." };
    } catch (error) {
        console.error("Unexpected error in deleteClient:", error);
        return { success: false, error: "An unexpected error occurred while deleting the user." };
    }
}
