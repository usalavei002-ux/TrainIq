import { auth } from "@/src/auth";
import AthleteProfile from "@/src/pages/profile/AthleteProfile";
import { getUserPhotos } from "@/src/entities/photos/model/photo.service";
import { redirect } from "next/navigation";
import AthleteStoreInitializer from "@/src/pages/profile/lib/AthleteStoreInicializer";

export default async function ProfilePage() {

    const session = await auth()
    if (!session?.user) redirect('/login')

    const photos = await getUserPhotos(session.user.id);

    return (
        <>  
            <AthleteStoreInitializer photos={photos}/>
            <AthleteProfile currentRole='athlete'/>
        </>
    )

    
}