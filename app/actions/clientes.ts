import {createClient} from "@/utils/supabase/server";


export const getClientName = async () => {
    try {
        const supabase = await createClient();
        const user = await supabase.auth.getUser();

        const { data, error } = await supabase.from('users').select('*,odoo_clients(name)').eq('user_id', user.data?.user?.id);
        if (error) {
            console.error("Error fetching user permissions:", error);
            return { success: false, error: error.message };
        }
        if (data && data[0]?.client_name) {

            return { client:data[0]?.odoo_clients.name };
        }else{
            throw new Error(`Error en la petición: ${error}`);
        }
    } catch (e) {
        console.error("Error in getUserPermissions:", e);
        return { success: false, error: "An unexpected error occurred" };

    }
}

export const getClientCode = async () => {
    try {
        const supabase = await createClient();
        const user = await supabase.auth.getUser();

        const { data, error } = await supabase.from('users').select('*,gama_clients(code)').eq('user_id', user.data?.user?.id);
        if (error) {
            console.error("Error fetching user permissions:", error);
            return { success: false, error: error.message };
        }
        if (data && data[0]?.client_code) {

            return { code:data[0]?.gama_clients.code };
        }else{
            throw new Error(`Error en la petición: ${error}`);
        }
    } catch (e) {
        return { success: false, error: "An unexpected error occurred", e };
    }
}

export const getClientData = async () => {
    try {
        const supabase = await createClient();
        const user = await supabase.auth.getUser();

        const { data, error } = await supabase.from('users').select('*,roles(name)').eq('user_id', user.data?.user?.id);
        if (error) {
            console.error("Error fetching user permissions:", error);
            return { success: false, error: error.message };
        }
        if (data && data[0]) {
            return {rol:data[0].roles.name, userName: user.data?.user?.email, country: data[0].country};
        }else{
            throw new Error(`Error en la petición: ${error}`);
        }
    } catch (e) {
        return { success: false, error: "An unexpected error occurred", e };
    }
}

export const getClients = async () => {
    try {
        const supabase = await createClient();

        const { data, error } = await supabase.rpc('get_user_and_permissions');
        if (error) {
            console.error("Error fetching users:", error);
            return { success: false, error: error.message };
        }
        if (data ) {
            return  data;
        } else {
            throw new Error(`Error en la petición: ${error}`);
        }
    } catch (e) {
        return { success: false, error: "An unexpected error occurred", e };
    }
}

export const createUser = async (userData: {
    name: string,
    email: string,
    password: string,
    role_id: string,
    country?: string,
    odoo_name?: string,
    gama_name?: string,
    gama_code?: string,
}) => {
    try {
        const supabase = await createClient();

        const {error, data} = await supabase.auth.signUp({
            email: userData.email,
            password: userData.password,
        });
        if (error) {
            console.error("Error signing up user:", error);
            return { success: false, error: error.message };
        }

        if (!data.user) {
            return { success: false, error: "User not created in auth" };
        }

        let odooClientId: number | null = null;
        if (userData.odoo_name) {
            const { data: odooData, error: odooError } = await supabase.from('odoo_clients').insert({ name: userData.odoo_name }).select('id').single();
            if (odooError) {
                console.error("Error creating odoo client:", odooError);
                return { success: false, error: odooError.message };
            }
            odooClientId = odooData.id;
        }

        let gamaClientId: number | null = null;
        if (userData.gama_name && userData.gama_code) {
            const { data: gamaData, error: gamaError } = await supabase.from('gama_clients').insert({ name: userData.gama_name, code: userData.gama_code }).select('id').single();
            if (gamaError) {
                console.error("Error creating gama client:", gamaError);
                return { success: false, error: gamaError.message };
            }
            gamaClientId = gamaData.id;
        }

        const { error: er } = await supabase.from('users').insert({
            role_id: Number(userData.role_id),
            user_id: data.user.id,
            name: userData.name,
            email: userData.email,
            country: userData.country === " " ? null : userData.country,
            client_name: odooClientId ? odooClientId : null,
            client_code: gamaClientId ? gamaClientId : null,
        })
        if (er) {
            console.error("Error creating user in users table:", er);
            return { success: false, error: er.message };
        }



        //const { data, error } = await supabase.from('users').insert(userData).select();
        // if (error) {
        //     console.error("Error creating user:", error);
        //     return { success: false, error: error.message };
        // }
        return { success: true, data: data.user.email };
    } catch (e) {
        console.error("Error in createUser:", e);
        return { success: false, error: "An unexpected error occurred" };
    }
}
