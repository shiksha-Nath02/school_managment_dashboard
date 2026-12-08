import { useState, useEffect } from 'react';
import studentService from '@/services/studentService';
import { printTransferCertificate, dateInWords, fmtDateDMY } from '@/utils/transferCertificate';
import { Loader2, Printer, FileSignature, Search } from 'lucide-react';

const inputCls = 'px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-400 bg-white w-full';
const todayDMY = () => fmtDateDMY(new Date());

// Editable TC fields, grouped for the form. value filled on student select.
const BLANK = {
  serialNo: '', penNo: '', admissionNo: '',
  studentName: '', motherName: '', fatherName: '',
  dob: '', dobWords: '', dobRaw: '',
  nationality: 'Indian', firstAdmission: '', lastClass: '',
  promotion: 'Yes', duesPaid: '', activities: '--', conduct: 'Good',
  issueDate: todayDMY(), reason: '', remarks: 'No',
};

export default function TransferCertificateTab({ classes }) {
  const [selectedClass, setSelectedClass] = useState('');
  const [search, setSearch] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [form, setForm] = useState({ ...BLANK });

  // Debounce the search box so we don't hit the API on every keystroke.
  const [debouncedSearch, setDebouncedSearch] = useState('');
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(t);
  }, [search]);

  // Load the student list whenever the class filter or the search term changes.
  // Either is enough on its own (search matches name OR admission number across
  // all classes); with no class and no search we show nothing.
  useEffect(() => {
    if (!selectedClass && !debouncedSearch) {
      setStudents([]); setSelectedStudent(''); setForm({ ...BLANK, issueDate: todayDMY() });
      return;
    }
    setLoading(true);
    const params = {};
    if (selectedClass) params.class_id = selectedClass;
    if (debouncedSearch) params.search = debouncedSearch;
    studentService.getStudents(params)
      .then((res) => setStudents(res.students || []))
      .catch((err) => { console.error(err); setStudents([]); })
      .finally(() => setLoading(false));
    setSelectedStudent('');
    setForm({ ...BLANK, issueDate: todayDMY() });
  }, [selectedClass, debouncedSearch]);

  const onPickStudent = (id) => {
    setSelectedStudent(id);
    const s = students.find((x) => String(x.id) === String(id));
    if (!s) { setForm({ ...BLANK, issueDate: todayDMY() }); return; }
    const cls = s.class ? `${s.class.class_name}${s.class.section ? ' - ' + s.class.section : ''}` : '';
    setForm({
      ...BLANK,
      issueDate: todayDMY(),
      penNo: s.pen_number || '',
      admissionNo: s.admission_number || '',
      studentName: s.user?.name || '',
      motherName: s.mother_name || '',
      fatherName: s.father_name || '',
      dob: fmtDateDMY(s.date_of_birth),
      dobWords: dateInWords(s.date_of_birth),
      dobRaw: s.date_of_birth || '',
      nationality: s.nationality || 'Indian',
      firstAdmission: s.admission_date ? fmtDateDMY(s.admission_date) : '',
      lastClass: cls,
    });
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const generate = () => {
    if (!form.studentName) return;
    printTransferCertificate(form);
  };

  const field = (label, key, opts = {}) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</label>
      {opts.select ? (
        <select value={form[key]} onChange={set(key)} className={inputCls}>
          {opts.select.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input value={form[key]} onChange={set(key)} placeholder={opts.ph || ''} className={inputCls} />
      )}
    </div>
  );

  return (
    <div className="space-y-5">
      {/* selectors */}
      <div className="bg-white border border-gray-200 rounded-2xl px-5 py-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1 min-w-[160px]">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Class (optional)</label>
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className={inputCls}>
              <option value="">— Any class —</option>
              {classes.map((c) => <option key={c.id} value={c.id}>{c.class_name}-{c.section}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-[220px]">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Search (name / admission no.)</label>
            <div className="relative">
              <Search className="w-4 h-4 text-gray-300 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a name or admission number…"
                className={inputCls + ' pl-9'}
              />
            </div>
          </div>
          <div className="flex flex-col gap-1 min-w-[260px]">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Student</label>
            <select value={selectedStudent} onChange={(e) => onPickStudent(e.target.value)} className={inputCls} disabled={(!selectedClass && !debouncedSearch) || loading}>
              <option value="">{loading ? 'Loading…' : students.length ? `— Select a student (${students.length}) —` : (!selectedClass && !debouncedSearch) ? '— Pick a class or search —' : '— No matches —'}</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.user?.name} · {s.admission_number}{s.class ? ` · ${s.class.class_name}-${s.class.section}` : ''}
                </option>
              ))}
            </select>
          </div>
          {loading && <Loader2 className="w-5 h-5 animate-spin text-gray-400 mb-2" />}
        </div>
      </div>

      {/* editable form */}
      {selectedStudent ? (
        <div className="bg-white border border-gray-200 rounded-2xl px-5 py-5 space-y-4">
          <p className="text-xs text-gray-400">Prefilled from the student record — edit anything, then generate. (Nothing is saved; this prints only.)</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {field('Serial No.', 'serialNo', { ph: 'e.g. 49/26' })}
            {field('Pen No.', 'penNo')}
            {field('Admission No.', 'admissionNo')}
            {field("Student's Name", 'studentName')}
            {field("Mother's Name", 'motherName')}
            {field("Father's Name", 'fatherName')}
            {field('Date of Birth (figures)', 'dob', { ph: 'dd/mm/yyyy' })}
            <div className="md:col-span-2">{field('Date of Birth (in words)', 'dobWords')}</div>
            {field('Nationality', 'nationality')}
            {field('Date of first admission (with class)', 'firstAdmission', { ph: 'e.g. 03/04/2024 ; Class IX' })}
            {field('Class last studied', 'lastClass')}
            {field('Qualified for promotion', 'promotion', { select: ['Yes', 'No'] })}
            {field('Month upto which dues paid', 'duesPaid', { ph: 'e.g. March 2026' })}
            {field('Games / co-curricular activities', 'activities')}
            {field('General conduct', 'conduct')}
            {field('Date of issue', 'issueDate', { ph: 'dd/mm/yyyy' })}
            {field('Reason for leaving', 'reason', { ph: "e.g. Parent's Request" })}
            {field('Any other remarks', 'remarks')}
          </div>
          <button
            onClick={generate}
            className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white rounded-xl text-sm font-semibold hover:bg-brand-600 transition-all"
          >
            <Printer className="w-4 h-4" /> Generate Transfer Certificate
          </button>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center text-gray-400 flex flex-col items-center gap-2">
          <FileSignature className="w-8 h-8 text-gray-300" />
          Search by name or admission number — or pick a class — then select a student to prepare a Transfer Certificate.
        </div>
      )}
    </div>
  );
}
