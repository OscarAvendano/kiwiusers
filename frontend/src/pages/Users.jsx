import { useEffect, useState } from "react";
import api from "../services/api";

export default function Users() {
    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState([]);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [editingUser, setEditingUser] = useState(null);

    const [newUser, setNewUser] = useState({
        firstName: "",
        lastName: "",
        personalEmail: "",
        city: "",
        birthDate: "",
        registrationDate: "",
        roleId: ""
    });

    const [newRoleId, setNewRoleId] = useState("");

    useEffect(() => {
        fetchUsers();
        fetchRoles();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get("/users");
            setUsers(res.data);
        } catch (err) {
            console.error("Error loading users", err);
        }
    };

    const fetchRoles = async () => {
        try {
            const res = await api.get("/roles");
            setRoles(res.data);
        } catch (err) {
            console.error("Error loading roles:", err);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post("/users", newUser);
            setNewUser({
                firstName: "",
                lastName: "",
                personalEmail: "",
                city: "",
                birthDate: "",
                registrationDate: "",
                roleId: ""
            });
            setShowCreateModal(false);
            fetchUsers();
        } catch (err) {
            console.error("Error creating user", err);
        }
    };

    // const handleDelete = async (id) => {
    //     if (!confirm("Are you sure you want to delete this user?")) return;
    //     try {
    //         await api.delete(`/users/${id}`);
    //         fetchUsers();
    //     } catch (err) {
    //         console.error("Error deleting user:", err);
    //     }
    // };

    const handleEditRole = (user) => {
        setEditingUser(user);
        setNewRoleId(user.role?.id || "");
    };

    const handleSaveRole = async () => {
        try {
            await api.put(`/users/${editingUser.id}/${newRoleId}`);
            setEditingUser(null);
            setNewRoleId("");
            fetchUsers();
        } catch (err) {
            console.error("Error updating:", err);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Users</h2>

            <button
                onClick={() => setShowCreateModal(true)}
                className="mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
                Create User
            </button>

            <table className="table-auto w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border px-4 py-2">ID</th>
                        <th className="border px-4 py-2">First Name</th>
                        <th className="border px-4 py-2">Last Name</th>
                        <th className="border px-4 py-2">Email</th>
                        <th className="border px-4 py-2">Role</th>
                        <th className="border px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id}>
                            <td className="border px-4 py-2">{u.id}</td>
                            <td className="border px-4 py-2">{u.firstName}</td>
                            <td className="border px-4 py-2">{u.lastName}</td>
                            <td className="border px-4 py-2">{u.personalEmail}</td>
                            <td className="border px-4 py-2">{u.role ? u.role.name : "—"}</td>
                            <td className="border px-4 py-2 space-x-2">
                                <button
                                    onClick={() => setSelectedUser(u)}
                                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                                >
                                    View
                                </button>
                                <button
                                    onClick={() => handleEditRole(u)}
                                    className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                                >
                                    Edit Role
                                </button>
                                {/* <button
                                    onClick={() => handleDelete(u.id)}
                                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                >
                                    Delete
                                </button> */}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {showCreateModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded shadow-lg w-96">
                        <h3 className="text-lg font-bold mb-4">Create User</h3>
                        <form onSubmit={handleCreate} className="space-y-3">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    value={newUser.firstName}
                                    onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })}
                                    className="border p-2 rounded w-full"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    value={newUser.lastName}
                                    onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })}
                                    className="border p-2 rounded w-full"
                                    required
                                />
                            </div>

                            <input
                                type="email"
                                placeholder="Personal Email"
                                value={newUser.personalEmail}
                                onChange={(e) => setNewUser({ ...newUser, personalEmail: e.target.value })}
                                className="border p-2 rounded w-full"
                                required
                            />

                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="City"
                                    value={newUser.city}
                                    onChange={(e) => setNewUser({ ...newUser, city: e.target.value })}
                                    className="border p-2 rounded w-1/2"
                                />

                                <div className="w-1/2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Birth Date
                                    </label>
                                    <input
                                        type="date"
                                        value={newUser.birthDate}
                                        onChange={(e) => setNewUser({ ...newUser, birthDate: e.target.value })}
                                        className="border p-2 rounded w-full"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Registration Date
                                </label>
                                <input
                                    type="date"
                                    value={newUser.registrationDate || new Date().toISOString().split("T")[0]}
                                    disabled
                                    className="border p-2 rounded w-full bg-gray-100 text-gray-600"
                                />
                            </div>

                            <select
                                value={newUser.roleId}
                                onChange={(e) => setNewUser({ ...newUser, roleId: e.target.value })}
                                className="border p-2 rounded w-full"
                            >
                                <option value="">Select a role</option>
                                {roles.map((r) => (
                                    <option key={r.id} value={r.id}>
                                        {r.name}
                                    </option>
                                ))}
                            </select>

                            <div className="flex justify-end space-x-2">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                                >
                                    Save
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}

            {selectedUser && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded shadow-lg w-96">
                        <h3 className="text-lg font-bold mb-4">User Details</h3>
                        <p><strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName}</p>
                        <p><strong>Personal Email:</strong> {selectedUser.personalEmail}</p>
                        <p><strong>Corporate Email:</strong> {selectedUser.credential?.corporateEmail || "—"}</p>
                        <p><strong>City:</strong> {selectedUser.city}</p>
                        <p><strong>Birth Date:</strong> {selectedUser.birthDate}</p>
                        <p><strong>Registration Date:</strong> {selectedUser.registrationDate}</p>
                        <p><strong>Role:</strong> {selectedUser.role?.name || "—"}</p>
                        <div className="mt-4 text-right">
                            <button
                                onClick={() => setSelectedUser(null)}
                                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {editingUser && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded shadow-lg w-96">
                        <h3 className="text-lg font-bold mb-4">
                            Edit Role for {editingUser.firstName}
                        </h3>
                        <select
                            value={newRoleId}
                            onChange={(e) => setNewRoleId(e.target.value)}
                            className="border p-2 w-full rounded mb-4"
                        >
                            <option value="">Select a role</option>
                            {roles.map((r) => (
                                <option key={r.id} value={r.id}>
                                    {r.name}
                                </option>
                            ))}
                        </select>
                        <div className="flex justify-end space-x-2">
                            <button
                                onClick={() => setEditingUser(null)}
                                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSaveRole}
                                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
