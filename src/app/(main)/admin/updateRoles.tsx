'use server';

import { clerkClient } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

// server action to update user roles
export async function updateRoles(formData: FormData) {
    const id = formData.get('id') as string;
    const roles = formData.getAll('roles') as string[]; // multiple selections

    if (!id) throw new Error('Missing user ID');

    (await clerkClient()).users.updateUserMetadata(id, {
        publicMetadata: { roles },
    });

    redirect('/admin/users');
}
