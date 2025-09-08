import { useEffect, useState } from "react";
import api from "../services/api";

export default function Teams() {
    const [teams, setTeams] = useState([]);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingTeam, setEditingTeam] = useState(null);

    const [teamData, setTeamData] = useState({
        name: "",
        leaderName: "",
        teamEmail: ""
    });

    useEffect(() => {
        fetchTeams();
    }, []);

    const fetchTeams = async () => {
        try {
            const res = await api.get("/teams");
            setTeams(res.data);
        } catch (err) {
            console.error("An error occurred while loading the teams:", err);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post("/teams", teamData);
            setTeamData({ name: "", leaderName: "", teamEmail: "" });
            setShowCreateModal(false);
            fetchTeams();
        } catch (err) {
            console.error("An error occurred while creating the team:", err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this team?")) return;
        try {
            await api.delete(`/teams/${id}`);
            fetchTeams();
        } catch (err) {
            console.error("An error occurred while deleting the team:", err);
        }
    };

    const handleEdit = (team) => {
        setEditingTeam(team);
        setTeamData({
            name: team.name,
            leaderName: team.leaderName,
            teamEmail: team.teamEmail
        });
    };

    const handleSaveEdit = async () => {
        try {
            await api.put(`/teams/${editingTeam.id}`, teamData);
            setEditingTeam(null);
            setTeamData({ name: "", leaderName: "", teamEmail: "" });
            fetchTeams();
        } catch (err) {
            console.error("Error updating:", err);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Teams</h2>

            <button
                onClick={() => setShowCreateModal(true)}
                className="mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
                Create Team
            </button>

            <table className="table-auto w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border px-4 py-2">ID</th>
                        <th className="border px-4 py-2">Name</th>
                        <th className="border px-4 py-2">Leader</th>
                        <th className="border px-4 py-2">Email</th>
                        <th className="border px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {teams.map((t) => (
                        <tr key={t.id}>
                            <td className="border px-4 py-2">{t.id}</td>
                            <td className="border px-4 py-2">{t.name}</td>
                            <td className="border px-4 py-2">{t.leaderName}</td>
                            <td className="border px-4 py-2">{t.teamEmail}</td>
                            <td className="border px-4 py-2 space-x-2">
                                <button
                                    onClick={() => handleEdit(t)}
                                    className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(t.id)}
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
                        <h3 className="text-lg font-bold mb-4">Create Team</h3>
                        <form onSubmit={handleCreate} className="space-y-3">
                            <input
                                type="text"
                                placeholder="Team Name"
                                value={teamData.name}
                                onChange={(e) => setTeamData({ ...teamData, name: e.target.value })}
                                className="border p-2 rounded w-full"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Leader Name"
                                value={teamData.leaderName}
                                onChange={(e) => setTeamData({ ...teamData, leaderName: e.target.value })}
                                className="border p-2 rounded w-full"
                                required
                            />
                            <input
                                type="email"
                                placeholder="Team Email"
                                value={teamData.teamEmail}
                                onChange={(e) => setTeamData({ ...teamData, teamEmail: e.target.value })}
                                className="border p-2 rounded w-full"
                                required
                            />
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

            {editingTeam && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded shadow-lg w-96">
                        <h3 className="text-lg font-bold mb-4">Edit Team</h3>
                        <input
                            type="text"
                            value={teamData.name}
                            onChange={(e) => setTeamData({ ...teamData, name: e.target.value })}
                            className="border p-2 rounded w-full mb-3"
                            required
                        />
                        <input
                            type="text"
                            value={teamData.leaderName}
                            onChange={(e) => setTeamData({ ...teamData, leaderName: e.target.value })}
                            className="border p-2 rounded w-full mb-3"
                            required
                        />
                        <input
                            type="email"
                            value={teamData.teamEmail}
                            onChange={(e) => setTeamData({ ...teamData, teamEmail: e.target.value })}
                            className="border p-2 rounded w-full mb-3"
                            required
                        />
                        <div className="flex justify-end space-x-2">
                            <button
                                onClick={() => setEditingTeam(null)}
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
