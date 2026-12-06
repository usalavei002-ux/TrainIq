import Image from "next/image"
import Link from "next/link"

import { socialIcons } from "../model/social-icons"
import type { SocialLink } from "./SocialLink.types"


export default function SocialLinks({socialLinks}: {socialLinks: SocialLink[]}) {

    return (
        <div className="flex gap-4">
            {socialLinks.map((social) => {
                const icon = socialIcons[social.type]

                return (
                    <Link
                        key={social.type}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-transform duration-200 hover:scale-110 hover:opacity-70"
                    >
                        <Image
                            src={icon}
                            alt={social.type}
                            width={24}
                            height={24}
                        />
                    </Link>
                )
            })}
        </div>
    )
}