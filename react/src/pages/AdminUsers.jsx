import { useState, useEffect, useCallback } from "react";
import { getUsers, updateUser, deleteUser } from "../api/admin.api";
import { useNotify } from "../hooks/useNotify";
import { formatDate } from "../utils/formatDate";
import "./AdminUsers.css";
import { Link } from "react-router-dom";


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

  const handleToggleStatus = async (user) => {
    const current = user.status === "suspended" ? "suspended" : "active";
    const next = current === "suspended" ? "active" : "suspended";
    const label = next === "suspended" ? "Suspendre" : "Réactiver";
    const ok = await confirm(`${label} cet utilisateur ?`);
    if (!ok) return;
    try {
      await updateUser(user.id, { status: next });
      notify(`Utilisateur ${next === "suspended" ? "suspendu" : "réactivé"}`, "success");
      load();
    } catch {
      notify("Impossible de modifier le statut", "error");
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
                <th>Statut</th>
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
                    <td>
                      <span className={`admin-users__badge admin-users__badge--${u.status === "suspended" ? "suspended" : "active"}`}>
                        {u.status === "suspended" ? "Suspendu" : "Actif"}
                      </span>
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
                    <td>
                      <span className={`admin-users__badge admin-users__badge--${u.status === "suspended" ? "suspended" : "active"}`}>
                        {u.status === "suspended" ? "Suspen" : "Actif"}
                      </span>
                    </td>
                    <td>{formatDate(u.created_at)}</td>
                    <td className="admin-users__actions">
                            <button 
                                className="btn-ghost" 
                                onClick={() => startEdit(u)}
                                title="Modifier cet utilisateur"
                                aria-label="Modifier">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                      </svg>
                            </button>

                            <button
                                className="btn-ghost"
                                onClick={() => handleToggleStatus(u)}
                                title={u.status === "suspended" ? "Réactiver cet utilisateur" : "Suspendre cet utilisateur"}
                                aria-label={u.status === "suspended" ? "Réactiver" : "Suspendre"}
                            >
                              {u.status === "suspended" ? (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 1 1-12.728 0m12.728 0L5.636 18.364m12.728-12.728L5.636 18.364" />
                                </svg>
                              )}
                            </button>

                            <button 
    className="btn-danger" 
    onClick={() => handleDelete(u.id)}
    title="Supprimer cet utilisateur"
    aria-label="Supprimer"
  >
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
                            </button>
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

      <Link to="/user/create" className="fab" aria-label="Créer un article">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </Link>
    </section>
  );
};

export default AdminUsers;
