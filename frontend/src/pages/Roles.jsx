import { useEffect, useState } from "react";
import api from "../services/api";

export default function Roles() {
    const [roles, setRoles] = useState([]);
    const [teams, setTeams] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingRole, setEditingRole] = useState(null);
    const [roleData, setRoleData] = useState({
        name: "",
        type: "",
        teamId: ""
    });

    useEffect(() => {
        fetchRoles();
        fetchTeams();
    }, []);

    const fetchRoles = async () => {
        try {
            const res = await api.get("/roles");
            setRoles(res.data);
        } catch (err) {
            console.error("An error occurred while loading roles:", err);
        }
    };

    const fetchTeams = async () => {
        try {
            const res = await api.get("/teams");
            setTeams(res.data);
        } catch (err) {
            console.error("An error occurred while loading teams:", err);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post("/roles", roleData);
            setRoleData({ name: "", type: "", teamId: "" });
            setShowCreateModal(false);
            fetchRoles();
        } catch (err) {
            console.error("An error occurred while creating the role:", err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this role?")) return;
        try {
            await api.delete(`/roles/${id}`);
            fetchRoles();
        } catch (err) {
            console.error("Error deleting role:", err);
        }
    };

    const handleEdit = (role) => {
        setEditingRole(role);
        setRoleData({ name: role.name, type: role.type, teamId: role.team?.id || "" });
    };

    const handleSaveEdit = async () => {
        try {
            await api.put(`/roles/${editingRole.id}`, roleData);
            setEditingRole(null);
            setRoleData({ name: "", type: "", teamId: "" });
            fetchRoles();
        } catch (err) {
            console.error("An error occurred while updating the role:", err);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Roles</h2>

            <button
                onClick={() => setShowCreateModal(true)}
                className="mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
                Create Role
            </button>

            <table className="table-auto w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border px-4 py-2">ID</th>
                        <th className="border px-4 py-2">Name</th>
                        <th className="border px-4 py-2">Type</th>
                        <th className="border px-4 py-2">Team</th>
                        <th className="border px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {roles.map((r) => (
                        <tr key={r.id}>
                            <td className="border px-4 py-2">{r.id}</td>
                            <td className="border px-4 py-2">{r.name}</td>
                            <td className="border px-4 py-2">{r.type}</td>
                            <td className="border px-4 py-2">{r.team ? r.team.name : "—"}</td>
                            <td className="border px-4 py-2 space-x-2">
                                <button
                                    onClick={() => handleEdit(r)}
                                    className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(r.id)}
                                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {showCreateModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded shadow-lg w-96">
                        <h3 className="text-lg font-bold mb-4">Create Role</h3>
                        <form onSubmit={handleCreate} className="space-y-3">
                            <input
                                type="text"
                                placeholder="Role Name"
                                value={roleData.name}
                                onChange={(e) => setRoleData({ ...roleData, name: e.target.value })}
                                className="border p-2 rounded w-full"
                                required
                            />
                            <select
                                value={roleData.type}
                                onChange={(e) => setRoleData({ ...roleData, type: e.target.value })}
                                className="border p-2 rounded w-full"
                                required
                            >
                                <option value="">Select type</option>
                                <option value="remote">Remote</option>
                                <option value="on-site">On-site</option>
                                <option value="hybrid">Hybrid</option>
                            </select>

                            <select
                                value={roleData.teamId || ""}
                                onChange={(e) => setRoleData({ ...roleData, teamId: e.target.value })}
                                className="border p-2 rounded w-full"
                                required
                            >
                                <option value="">Select a Team</option>
                                {teams.map((t) => (
                                    <option key={t.id} value={t.id}>
                                        {t.name}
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

            {editingRole && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded shadow-lg w-96">
                        <h3 className="text-lg font-bold mb-4">Edit Role</h3>
                        <input
                            type="text"
                            value={roleData.name}
                            onChange={(e) => setRoleData({ ...roleData, name: e.target.value })}
                            className="border p-2 rounded w-full mb-3"
                            required
                        />
                        <select
                            value={roleData.type}
                            onChange={(e) => setRoleData({ ...roleData, type: e.target.value })}
                            className="border p-2 rounded w-full mb-3"
                            required
                        >
                            <option value="">Select type</option>
                            <option value="remote">Remote</option>
                            <option value="on-site">On-site</option>
                            <option value="hybrid">Hybrid</option>
                        </select>

                        <select
                            value={roleData.teamId || ""}
                            onChange={(e) => setRoleData({ ...roleData, teamId: e.target.value })}
                            className="border p-2 rounded w-full mb-3"
                            required
                        >
                            <option value="">Select a Team</option>
                            {teams.map((t) => (
                                <option key={t.id} value={t.id}>
                                    {t.name}
                                </option>
                            ))}
                        </select>

                        <div className="flex justify-end space-x-2">
                            <button
                                onClick={() => setEditingRole(null)}
                                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSaveEdit}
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
