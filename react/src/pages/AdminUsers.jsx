import { useState, useEffect, useCallback } from "react";
import { getUsers, updateUser, deleteUser } from "../api/admin.api";
import { useNotify } from "../hooks/useNotify";
import { formatDate } from "../utils/formatDate";
import "./AdminUsers.css";

const ROLES = ["user", "admin"];

const AdminUsers = () => {
  const { notify, confirm } = useNotify();
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(true);
  const perPage = 5;

  const load = useCallback(async () => {
    setLoading(true);
    const res = await getUsers({ search, page, per_page: perPage });
    setUsers(res.data.users);
    setTotal(res.data.total);
    setLoading(false);
  }, [search, page]);

  useEffect(() => { load(); }, [load]);

  // reset page on new search
  useEffect(() => { setPage(1); }, [search]);

  const totalPages = Math.ceil(total / perPage);

  const startEdit = (user) => {
    setEditingId(user.id);
    setEditForm({ username: user.username, email: user.email, role: user.role });
  };

  const handleSave = async (id) => {
    try {
      await updateUser(id, editForm);
      notify("Utilisateur mis à jour", "success");
      setEditingId(null);
      load();
    } catch {
      notify("Erreur lors de la mise à jour", "error");
    }
  };

  const handleDelete = async (id) => {
    const ok = await confirm("Supprimer cet utilisateur ?");
    if (!ok) return;
    try {
      await deleteUser(id);
      notify("Utilisateur supprimé", "success");
      load();
    } catch {
      notify("Suppression impossible", "error");
    }
  };

  return (
    <section className="admin-users">
      <header className="admin-users__header">
        <div>
          <h1 className="page-title">Utilisateurs</h1>
          <p className="page-subtitle">{total} membre{total > 1 ? "s" : ""} au total</p>
        </div>
        <input
          className="admin-users__search"
          type="search"
          placeholder="Rechercher par nom…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <div className="glass-panel admin-users__table-wrap">
        {loading ? (
          <p className="admin-users__state">Chargement…</p>
        ) : users.length === 0 ? (
          <p className="admin-users__state">Aucun résultat</p>
        ) : (
          <table className="admin-users__table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Inscrit le</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) =>
                editingId === u.id ? (
                  <tr key={u.id} className="admin-users__row--editing">
                    <td>
                      <input value={editForm.username} onChange={(e) => setEditForm({ ...editForm, username: e.target.value })} />
                    </td>
                    <td>
                      <input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                    </td>
                    <td>
                      <select value={editForm.role} onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}>
                        {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </td>
                    <td>{formatDate(u.created_at)}</td>
                    <td className="admin-users__actions">
                      <button className="btn-primary" onClick={() => handleSave(u.id)}>Sauver</button>
                      <button className="btn-ghost" onClick={() => setEditingId(null)}>Annuler</button>
                    </td>
                  </tr>
                ) : (
                  <tr key={u.id}>
                    <td className="admin-users__name">{u.username}</td>
                    <td>{u.email}</td>
                    <td><span className={`admin-users__badge admin-users__badge--${u.role}`}>{u.role}</span></td>
                    <td>{formatDate(u.created_at)}</td>
                    <td className="admin-users__actions">
                      <button className="btn-ghost" onClick={() => startEdit(u)}>Modifier</button>
                      <button className="btn-danger" onClick={() => handleDelete(u.id)}>Supprimer</button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
      </div>

      {totalPages > 1 && (
        <div className="admin-users__pagination">
          <button className="btn-ghost" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>← Préc.</button>
          <span>{page} / {totalPages}</span>
          <button className="btn-ghost" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Suiv. →</button>
        </div>
      )}
    </section>
  );
};

export default AdminUsers;
