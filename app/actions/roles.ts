import {createClient} from "@/utils/supabase/server";

export const getPermissions = async () => {
    try {
        const supabase = await createClient();
        const user = await supabase.auth.getUser();

        const { data, error } = await supabase
            .rpc(
                'get_modules_by_user_id'
                , {
                    user_uuid
                        : user.data?.user?.id });

        if (error) {
            console.error("Error fetching user permissions:", error);
            return { success: false, error: error.message };
        }
        return { success: true, data };
    } catch (e) {
        console.error("Error in getUserPermissions:", e);
        return { success: false, error: "An unexpected error occurred" };

    }
}

export const getRoles = async () => {
    try {
        const supabase = await createClient();
        const { data, error } = await supabase.from('roles').select('id, name');
        if (error) {
            console.error("Error fetching roles:", error);
            return { success: false, error: error.message };
        }
        return { success: true, data };
    } catch (e) {
        console.error("Error in getRoles:", e);
        return { success: false, error: "An unexpected error occurred" };
    }
}
