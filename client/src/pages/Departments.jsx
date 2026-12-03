import { useEffect, useState } from "react";
import { Building2, Pencil, Plus, Trash2, Users } from "lucide-react";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import DepartmentForm from "../components/departments/DepartmentForm";
import { btnPrimary, iconBtn, iconBtnDanger } from "../components/ui/styles";
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from "../api/departmentApi";
import { parseError } from "../api/http";
import { useToast } from "../context/ToastContext";

export default function Departments() {
  const toast = useToast();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getDepartments();
        setDepartments(data);
        setLoadError("");
      } catch (err) {
        setLoadError(parseError(err).messages[0]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [refreshKey]);

  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (d) => { setEditing(d); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditing(null); };

  const handleSave = async (form) => {
    try {
      if (editing) {
        await updateDepartment(editing._id, form);
        toast("Department updated");
      } else {
        await createDepartment(form);
        toast("Department added");
      }
      closeForm();
      setRefreshKey((k) => k + 1);
      return null;
    } catch (err) {
      return parseError(err);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteDepartment(toDelete._id);
      toast(`${toDelete.name} was removed`);
      setToDelete(null);
      setRefreshKey((k) => k + 1);
    } catch (err) {
      toast(parseError(err).messages[0], "error");
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800">Departments</h1>
          <p className="mt-1 text-slate-500">Organise your company into teams.</p>
        </div>
        <button onClick={openAdd} className={btnPrimary}>
          <Plus size={16} /> Add department
        </button>
      </div>

      {loadError && <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{loadError}</p>}

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-48 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      ) : departments.length === 0 && !loadError ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="text-lg font-semibold text-slate-700">No departments yet</p>
          <p className="mt-1 text-sm text-slate-500">Create your first department to start adding employees.</p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {departments.map((d) => (
            <div key={d._id} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-500 text-white">
                  <Building2 size={22} />
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(d)} className={iconBtn} aria-label={`Edit ${d.name}`} title="Edit">
                    <Pencil size={17} />
                  </button>
                  <button
                    onClick={() => setToDelete(d)}
                    disabled={d.employeeCount > 0}
                    className={iconBtnDanger}
                    aria-label={`Delete ${d.name}`}
                    title={d.employeeCount > 0 ? "Move or remove its employees first" : "Delete"}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-800">{d.name}</h3>
              <p className="mt-1 line-clamp-2 min-h-10 text-sm text-slate-500">{d.description || "No description added."}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                <Users size={14} />
                {d.employeeCount} {d.employeeCount === 1 ? "employee" : "employees"}
              </span>
            </div>
          ))}
        </div>
      )}

      {formOpen && (
        <Modal title={editing ? "Edit department" : "Add department"} onClose={closeForm} maxWidth="max-w-lg">
          <DepartmentForm department={editing} onSubmit={handleSave} onCancel={closeForm} />
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete department?"
          message={`"${toDelete.name}" will be permanently removed.`}
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}