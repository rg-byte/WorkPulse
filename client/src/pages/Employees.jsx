import { useEffect, useState } from "react";
import { Plus, Download } from "lucide-react";
import EmployeeFilters from "../components/employees/EmployeeFilters";
import EmployeeTable from "../components/employees/EmployeeTable";
import EmployeeForm from "../components/employees/EmployeeForm";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Pagination from "../components/ui/Pagination";
import { btnPrimary, btnSecondary } from "../components/ui/styles";
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from "../api/employeeApi";
import { getDepartments } from "../api/departmentApi";
import { downloadEmployeesCsv } from "../api/reportApi";
import { parseError } from "../api/http";
import useDebounce from "../hooks/useDebounce";
import { useToast } from "../context/ToastContext";

const LIMIT = 8;

export default function Employees() {
  const toast = useToast();

  // data
  const [departments, setDepartments] = useState([]);
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // filters
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("-createdAt");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search);

  // modals
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // departments for the filter and the form (loaded once)
  useEffect(() => {
    getDepartments().then((res) => setDepartments(res.data)).catch(() => {});
  }, []);

  // employees: runs again whenever a filter, the page or refreshKey changes
  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      try {
        const { data } = await getEmployees({
          search: debouncedSearch || undefined,
          department: department || undefined,
          status: status || undefined,
          sort,
          page,
          limit: LIMIT,
        });
        if (ignore) return;
        setRows(data.data);
        setMeta({ total: data.total, totalPages: data.totalPages });
        setLoadError("");
        // deleted the last row of the last page: step back one page
        if (data.totalPages > 0 && data.page > data.totalPages) setPage(data.totalPages);
      } catch (err) {
        if (!ignore) setLoadError(parseError(err).messages[0]);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => { ignore = true; };
  }, [debouncedSearch, department, status, sort, page, refreshKey]);

  // a new filter always starts from page 1
  const withReset = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (employee) => { setEditing(employee); setFormOpen(true); };
  const closeForm = () => { setFormOpen(false); setEditing(null); };

  // returns null on success, or the parsed error so the form can display it
  const handleSave = async (form) => {
    try {
      if (editing) {
        await updateEmployee(editing._id, form);
        toast("Employee updated");
      } else {
        await createEmployee(form);
        toast("Employee added");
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
      await deleteEmployee(toDelete._id);
      toast(`${toDelete.fullname} was removed`);
      setToDelete(null);
      setRefreshKey((k) => k + 1);
    } catch (err) {
      toast(parseError(err).messages[0], "error");
    } finally {
      setDeleting(false);
    }
  };

  const handleExport = async () => {
    try {
      await downloadEmployeesCsv();
      toast("CSV downloaded");
    } catch (err) {
      toast(parseError(err).messages[0], "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800">Employees</h1>
          <p className="mt-1 text-slate-500">Register, search, update and manage employee records.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport} className={btnSecondary}>
            <Download size={16} /> Export CSV
          </button>
          <button onClick={openAdd} className={btnPrimary}>
            <Plus size={16} /> Add employee
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
        <EmployeeFilters
          search={search}
          onSearch={withReset(setSearch)}
          department={department}
          onDepartment={withReset(setDepartment)}
          status={status}
          onStatus={withReset(setStatus)}
          sort={sort}
          onSort={withReset(setSort)}
          departments={departments}
        />

        {loadError ? (
          <p className="m-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{loadError}</p>
        ) : (
          <EmployeeTable employees={rows} loading={loading} onEdit={openEdit} onDelete={setToDelete} />
        )}

        <Pagination page={page} totalPages={meta.totalPages} total={meta.total} limit={LIMIT} onChange={setPage} />
      </div>

      {formOpen && (
        <Modal
          title={editing ? "Edit employee" : "Add employee"}
          subtitle={editing ? `Update the details for ${editing.fullname}.` : "Fill in the details to register a new employee."}
          onClose={closeForm}
        >
          <EmployeeForm employee={editing} departments={departments} onSubmit={handleSave} onCancel={closeForm} />
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete employee?"
          message={`${toDelete.fullname} (${toDelete.employeeId}) will be permanently removed. This cannot be undone.`}
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}