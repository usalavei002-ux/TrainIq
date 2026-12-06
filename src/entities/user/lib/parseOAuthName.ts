export function parseOAuthName(name: string | null) {
    const trimmed = name?.trim();

    if (!trimmed) {
        return {
            firstName: '',
            lastName: '',
        };
    }

    const [firstName = '', ...lastNameParts] = trimmed.split(/\s+/);

    return {
        firstName,
        lastName: lastNameParts.join(' ') || '',
    };
}