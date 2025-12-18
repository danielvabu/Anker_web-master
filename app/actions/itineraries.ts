"use server"
import {createClient} from "@/utils/supabase/server";
import {itineraryItem} from "@/app/itinerarios/page";

export const newItinerary = async (itineraries: object) =>{

    try{
        const supabase = await createClient();
        const { data, error } = await supabase
            .from('itinerary')
            .insert(itineraries)
            .select();
        if (error) {
            console.error(error);
            return [];
        }
        return data;
    }catch (e) {
        console.error(e);
    }
};

export const getItineraries = async (): Promise<itineraryItem[]> =>{
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('itinerary')
        .select('*')
        .order('created_at', { ascending: false });
    if (error) {
        console.error(error);
        return [];
    }
    return data;
}
