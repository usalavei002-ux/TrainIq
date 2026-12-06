import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server";
import { Photo, DbPhoto } from "./photo.types";

export async function getPhotosByUserId(userId: string) {
    const { data, error } = await supabaseServer
        .from("photos")
        .select("id, user_id, created_at, storage_path")
        .eq("user_id", userId)
        .order("created_at", {
            ascending: false,
        });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

export async function getPhotoById(id: string): Promise<DbPhoto | null> {
    const { data, error } = await supabaseServer
        .from("photos")
        .select("id, user_id, created_at, storage_path")
        .eq("id", id)
        .maybeSingle()

    if (error) {
        throw new Error(error.message);
    }

    if(!data) return null

    return {
        id: data.id,
        userId: data.user_id,
        createdAt: data.created_at,
        storagePath: data.storage_path
    };
}

export async function deletePhotoById(id: string): Promise<void> {
    const { error } = await supabaseServer
        .from("photos")
        .delete()
        .eq("id", id)

    if (error) {
        throw new Error(error.message)
    }
}

export async function createPhoto({
    userId,
    storagePath
}: {
    userId:string
    storagePath:string
}) {

    const {data,error} = await supabaseServer
        .from("photos")
        .insert({
            user_id:userId,
            storage_path:storagePath
        })
        .select()
        .single()


    if(error){
        throw new Error(error.message)
    }


    return data
}