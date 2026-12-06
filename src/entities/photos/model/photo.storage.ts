import { supabaseServer } from "@/src/shared/lib/supabase/supabase-server";

export async function createPhotoUrl(path: string) {
    const { data, error } = await supabaseServer
        .storage
        .from("photos")
        .createSignedUrl(path, 3600);

    if (error) {
        throw new Error(error.message);
    }

    return data.signedUrl;
}

export async function uploadPhotoToStorage({
    userId,
    file
}: {
    userId: string
    file: File
}) {

    const extension = file.name.split(".").pop()

    const fileName = `${crypto.randomUUID()}.${extension}`

    const path = `${userId}/${fileName}`


    const buffer = await file.arrayBuffer()


    const { error } = await supabaseServer
        .storage
        .from("photos")
        .upload(
            path,
            buffer,
            {
                contentType: file.type
            }
        )


    if(error){
        throw new Error(error.message)
    }


    return path
}

export async function deletePhotoFromStorage(storagePath: string): Promise<void> {
    const { error } = await supabaseServer.storage
        .from("photos")
        .remove([storagePath])

    if (error) {
        throw new Error(error.message)
    }
}