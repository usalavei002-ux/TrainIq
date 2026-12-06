import type { SocialLink } from "@/src/pages/coach-profile/ui/SocialLink.types"

type CoachProfile = {
    user: {
        firstName: string
        lastName: string
        email: string
        imageUrl: string
    }

    phone: string
    createdAt: string

    socialLinks: SocialLink[]

    stats: {
        workouts: number
        clients: number
        achievements: number
    }

    coachProfile: {
        experience: string
        education: string[]
        specialization: string[]
        bio: string
    }
}

export const mockCoachProfile: CoachProfile = {
    user: {
        firstName: "Alex",
        lastName: "Smith",
        email: "alex@example.com",
        imageUrl: "/mock/avatar.jpg",
    },

    phone: "+48 123 456 789",

    createdAt: "2025-04-12",

    socialLinks: [
        {
            type: 'instagram',
            url: "https://instagram.com/example"
        
        },
        {
            type: 'telegram',
            url: "https://t.me/example"
        },
        {
            type: 'facebook',
            url: "https://facebook.com/example"
        },
    ],

    stats: {
        clients: 12,
        workouts: 25,
        achievements: 7,
    },

    coachProfile: {
        experience: "3",
        education: ['B.S. in Exercise Science', 'NASM-CPT', 'Precision Nutrition Level 1'],
        specialization: ["Strength & Hypertrophy", 'Weight Loss', 'Athletic Perfomace', 'Nutrition Coaching'],
        bio: "Certified Personal Trainer. I enjoy strength training...",
    },
}

export const GymMock = {
    title: 'Anderson Training Studio',
    description: 'Private training facility focused on results and long-term progress',
    adress: '123 Fitness Bivd, Los Angeles, CA 90001, USA',
    phone: '+1(555)9876543',
    email: 'info@andersongym.com',
    url: 'https://static.vecteezy.com/system/resources/thumbnails/037/235/157/small_2x/ai-generated-gym-with-many-equipments-free-photo.jpg'
}