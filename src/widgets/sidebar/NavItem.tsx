import Link from 'next/link'
import { NavItemProps } from './NavItem.types'

export function NavItem({ href, icon, children }: NavItemProps) {
    return (
        <Link
            href={href}
            className="flex items-center w-full gap-3 border border-gray-200 px-4 py-2 hover:bg-indigo-200"
        >
            {icon}
            <span className="flex-1">{children}</span>
        </Link>
    )
}
