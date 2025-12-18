import {createClient} from "@/utils/supabase/server";

export const runtime = 'edge';

import {createUser, getClients} from "@/app/actions/clientes";
import {NextResponse} from "next/server";
import {changePassword, deleteClient} from "@/app/actions/user";

export const GET = async () => {
    try{
        const result = await getClients();
        return NextResponse.json({ success: true, data: result }, { status: 200 });
    } catch (error) {
        console.error("Error in GET request:", error);
        return NextResponse.json({ success: false, error: "An unexpected error occurred" }, {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}

export const POST = async (request: Request) => {
    try {
        const body = await request.json();
        const result = await createUser(body);
        if (!result.success) {
            return NextResponse.json({ success: false, error: result.error }, {
                status: 400,
                headers: { "Content-Type": "application/json" }
            });
        }
        return NextResponse.json({ success: true, data: result }, { status: 200 });
    } catch (error) {
        console.error("Error in POST request:", error);
        return NextResponse.json({ success: false, error: "An unexpected error occurred" }, {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}

export const PUT = async (request: Request) => {
    try {
        const body = await request.json();
        const supabase = await createClient();
        await supabase.auth.getUser();

        if (body.password && body.password.length >= 8) {
            await changePassword(body.id, body.password);
        }

        const { data, error } = await supabase.from('users').update({
            name: body.name,
            email: body.email,
            country: body.country === ' ' ? null : body.country,
            role_id: body.role_id,
        }).eq('user_id', body.id).select();


        if (error) {
            console.error("Error updating user data:", error);
            return NextResponse.json({ success: false, error: error.message }, {
                status: 400,
                headers: { "Content-Type": "application/json" }
            });
        }

        if (data[0]?.role_id && data[0]?.role_id === 9) {
            if(data[0].client_code !== null){
                const { error: clientError } = await supabase.from('gama_clients').update({
                    code: body.gama_code,
                    name: body.gama_name,
                }).eq('id', data[0].client_code);

                if (clientError) {
                    console.error("Error updating client data:", clientError);
                    return NextResponse.json({ success: false, error: clientError.message }, {
                        status: 400,
                        headers: { "Content-Type": "application/json" }
                    });
                }
            }else {
                const { data: gamaData ,error: clientError } = await supabase.from('gama_clients').insert({
                    code: body.gama_code,
                    name: body.gama_name,
                }).select();

                if (clientError) {
                    console.error("Error inserting client data:", clientError);
                    return NextResponse.json({ success: false, error: clientError.message }, {
                        status: 400,
                        headers: { "Content-Type": "application/json" }
                    });
                }

                console.log("Inserted Gama Data:", gamaData);

                const { error:errorClientGama } = await supabase.from('users').update({
                    client_code: gamaData[0].id,
                }).eq('user_id', body.id).select();

                if (errorClientGama) {
                    console.error("Error updating user client code:", errorClientGama);
                    return NextResponse.json({ success: false, error: errorClientGama?.message ?? '' }, {
                        status: 400,
                        headers: { "Content-Type": "application/json" }
                    });
                }
            }
        } else {
            const { error:errorClientGama } = await supabase.from('users').update({
                client_code: null,
                client_name: null,
            }).eq('user_id', body.id).select();
            if (errorClientGama) {
                console.error("Error updating user client code:", errorClientGama);
                return NextResponse.json({ success: false, error: errorClientGama?.message ?? '' }, {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                });
            }
        }

        if (data[0]?.role_id && data[0]?.role_id === 9) {
            if(data[0].client_name !== null){
                const { error: clientError } = await supabase.from('odoo_clients').update({
                    name: body.odoo_name,
                }).eq('id', data[0].client_name);

                if (clientError) {
                    console.error("Error updating client data:", clientError);
                    return NextResponse.json({ success: false, error: clientError?.message ?? '' }, {
                        status: 400,
                        headers: { "Content-Type": "application/json" }
                    });
                }
            }else {
                const { data: odooData ,error: clientError } = await supabase.from('odoo_clients').insert({
                    name: body.odoo_name,
                }).select();

                if (clientError) {
                    console.error("Error inserting client data:", clientError);
                    return NextResponse.json({ success: false, error: clientError?.message ?? '' }, {
                        status: 400,
                        headers: { "Content-Type": "application/json" }
                    });
                }

                const { error:errorClientGama } = await supabase.from('users').update({
                    client_name: odooData[0].id,
                }).eq('user_id', body.id).select();

                if (errorClientGama) {
                    console.error("Error updating user client code:", errorClientGama);
                    return NextResponse.json({ success: false, error: errorClientGama?.message ?? '' }, {
                        status: 400,
                        headers: { "Content-Type": "application/json" }
                    });
                }
            }
        }

        return NextResponse.json({ success: true, }, { status: 200 });
    } catch (error) {
        console.error("Error in PUT request:", error);
        return NextResponse.json({ success: false, error: "An unexpected error occurred" }, {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}

export const DELETE = async (request: Request) => {
    try {
        const body = await request.json();

        const supabase = await createClient();
        const { data, error } = await supabase.from('users').select().eq('user_id', body);

        if (data![0].role_id === 9) {
            const { error: clientError } = await supabase.from('users').delete().eq('id', data![0].id);
            if (clientError) {
                console.error("Error deleting client data:", clientError);
                return NextResponse.json({ success: false, error: clientError.message }, {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                });
            }
            const { error: odooError } = await supabase.from('odoo_clients').delete().eq('id', data![0].client_name);

            if (odooError) {
                console.error("Error deleting Odoo client data:", odooError);
                return NextResponse.json({ success: false, error: odooError.message }, {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                });
            }
            const { error: gamaError } = await supabase.from('gama_clients').delete().eq('id', data![0].client_code);
            if (gamaError) {
                console.error("Error deleting Gama client data:", gamaError);
                return NextResponse.json({ success: false, error: gamaError.message }, {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                });
            }

            const deleted = await deleteClient(body);

            if (!deleted.success) {
                return NextResponse.json({ success: false, error: deleted.error }, {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                });
            }
        } else {
            const { error: clientError } = await supabase.from('users').delete().eq('id', data![0].id);
            if (clientError) {
                console.error("Error deleting client data:", clientError);
                return NextResponse.json({ success: false, error: clientError.message }, {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                });
            }

            const deleted = await deleteClient(body);

            if (!deleted.success) {
                return NextResponse.json({ success: false, error: deleted.error }, {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                });
            }
        }
        if (error) {
            console.error("Error deleting user:", error);
            return NextResponse.json({ success: false, error: error.message }, {
                status: 400,
                headers: { "Content-Type": "application/json" }
            });
        }

        return NextResponse.json({ success: true, data:{} }, { status: 200 });
    } catch (error) {
        console.error("Error in DELETE request:", error);
        return NextResponse.json({ success: false, error: "An unexpected error occurred" }, {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}
