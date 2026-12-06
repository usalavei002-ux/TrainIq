'use client'

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { UserRoles } from "@/src/entities/user/model/user.roles"
import switchRoleAction from "../action/switch-role.action"
import { showToast } from "@/src/shared/lib/toast/show-toast"
import { useState } from "react"


type ToggleRoleSwitcherProps = {
    currentRole: UserRoles,
}

export default function ToggleRoleSwitcher({currentRole}: ToggleRoleSwitcherProps) {
    const [selectedRole, setSelectedRole] = useState<UserRoles>(currentRole)

    const onChangeHandler = async (role: UserRoles) => {

            const result = await switchRoleAction(role)
            if (result.type !== 'error') {
                setSelectedRole(role)
            }
            
            showToast({
                type: 'error',
                header: 'Error',
                description: result.message
            })

        
    }

    return (
        <ToggleGroup variant='outline' value={[selectedRole]}>
            <ToggleGroupItem
                value='athlete'
                aria-label='Toggle athlete'
                onClick={() => onChangeHandler('athlete')}
            >
                Athlete
            </ToggleGroupItem>
            <ToggleGroupItem
                value='coach'
                aria-label='Toggle couch'
                onClick={() => onChangeHandler('coach')}
            >
                Couch
            </ToggleGroupItem>
        </ToggleGroup>
    )
}