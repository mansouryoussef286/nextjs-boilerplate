import "server-only";
import { clerkClient, User } from '@clerk/nextjs/server';
import { updateRoles } from "../updateRoles";

export default async function UsersPage() {
    // console.log("👤 Current User ID:", userId);
    const clerk = await clerkClient();
    // console.log("👥 Clerk Client:", clerk);
    const users: User[] = (await clerk.users.getUserList({ limit: 10 })).data;
    // console.log("👥 Fetched Users:", users);


    return (
        <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-6">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-3">
                Manage Users
            </h1>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-left text-gray-700 text-sm uppercase tracking-wider">
                            <th className="px-4 py-3 rounded-tl-lg">Email</th>
                            <th className="px-4 py-3">Role</th>
                            <th className="px-4 py-3 rounded-tr-lg">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u: User, index) => (
                            <tr
                                key={u.id}
                                className={`border-b hover:bg-gray-50 transition ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                    }`}
                            >
                                <td className="px-4 py-3 text-gray-800">
                                    {u.emailAddresses[0]?.emailAddress}
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex gap-1 flex-wrap">
                                        {(u.publicMetadata?.roles as string[] | undefined)?.map((r) => (
                                            <span
                                                key={r}
                                                className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full
                                                    ${r === 'admin' ? 'bg-purple-100 text-purple-700'
                                                        : r === 'hr'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : r === 'finance'
                                                                ? 'bg-green-100 text-green-700'
                                                                : 'bg-gray-100 text-gray-600'
                                                    }`}
                                            >
                                                {r || 'none'}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <form action={updateRoles} className="flex items-center gap-3 flex-wrap">
                                        <input type="hidden" name="id" value={u.id} />

                                        {['hr', 'finance', 'admin'].map((roleOption) => (
                                            <label key={roleOption} className="flex items-center gap-1 text-sm">
                                                <input
                                                    type="checkbox"
                                                    name="roles"
                                                    value={roleOption}
                                                    defaultChecked={(u.publicMetadata?.roles as string[] | undefined)?.includes(roleOption)}
                                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                />
                                                {roleOption.toUpperCase()}
                                            </label>
                                        ))}

                                        <button
                                            type="submit"
                                            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition"
                                        >
                                            Update
                                        </button>
                                    </form>

                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
