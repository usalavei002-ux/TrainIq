import { User } from 'lucide-react'

const UserAvatarFallback = () => {
    return (
        <div className="w-64 h-64 rounded-full bg-gray-200 flex items-center justify-center">
            <User className="text-gray-500" size={64} />
        </div>
    )
}

export default UserAvatarFallback
