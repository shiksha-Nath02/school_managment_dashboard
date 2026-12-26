// ===== MARKS / EXAM CONSTANTS =====
// The report card renders a column for every exam type that actually has marks
// for the class being printed. Canonical layout (see utils/reportCard.js):
// Term 1 = UT-1, FA-1, SA-1 ; Term 2 = UT-2, FA-2, SA-2. Exams with no marks
// (e.g. UT-1/UT-2 when unit tests weren't uploaded) are simply omitted.
export const EXAM_TYPES = [
  { value: 'UT-1', label: 'UT-1' },
  { value: 'FA-1', label: 'FA-1' },
  { value: 'SA-1', label: 'SA-1' },
  { value: 'UT-2', label: 'UT-2' },
  { value: 'FA-2', label: 'FA-2' },
  { value: 'SA-2', label: 'SA-2' },
];

// Report-card term layout (unit tests included). The generator in
// utils/reportCard.js owns the live copy and filters these to the exams that
// have marks; kept here for reference/consistency.
export const REPORT_TERMS = [
  { term: 'Term 1', exams: ['UT-1', 'FA-1', 'SA-1'] },
  { term: 'Term 2', exams: ['UT-2', 'FA-2', 'SA-2'] },
];

export const GRADE_COLORS = {
  'A+': 'text-green-700 bg-green-50 border-green-200',
  'A':  'text-green-600 bg-green-50 border-green-200',
  'B+': 'text-blue-600 bg-blue-50 border-blue-200',
  'B':  'text-blue-500 bg-blue-50 border-blue-200',
  'C':  'text-amber-600 bg-amber-50 border-amber-200',
  'D':  'text-orange-600 bg-orange-50 border-orange-200',
  'F':  'text-red-600 bg-red-50 border-red-200',
  'AB': 'text-gray-500 bg-gray-50 border-gray-200',
};

// ===== TIMETABLE CONSTANTS =====
export const SCHOOL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const PERIODS = [
  { number: 1, startTime: '8:00 AM',  endTime: '8:40 AM'  },
  { number: 2, startTime: '8:40 AM',  endTime: '9:20 AM'  },
  { number: 3, startTime: '9:20 AM',  endTime: '10:00 AM' },
  { number: 4, startTime: '10:20 AM', endTime: '11:00 AM' },
  { number: 5, startTime: '11:00 AM', endTime: '11:40 AM' },
  { number: 6, startTime: '11:40 AM', endTime: '12:20 PM' },
  { number: 7, startTime: '1:00 PM',  endTime: '1:40 PM'  },
  { number: 8, startTime: '1:40 PM',  endTime: '2:20 PM'  },
];

export const SUBJECTS = [
  'Mathematics', 'English', 'Hindi', 'Science', 'Social Science',
  'Physics', 'Chemistry', 'Biology', 'Computer Science',
  'Physical Education', 'Art', 'Music', 'Library',
  'Moral Science', 'General Knowledge', 'Sanskrit'
];

// ===== ROLE CONFIGURATION =====
export const ROLES = {
  ADMIN: 'admin',
  SUPERADMIN: 'superadmin',
  TEACHER: 'teacher',
  STUDENT: 'student',
};

export const ROLE_CONFIG = {
  [ROLES.ADMIN]: {
    label: 'Admin',
    badge: 'Admin Portal',
    icon: '🛡️',
    color: 'brand',       // tailwind color key
    accent: '#2D5A27',
    lightBg: 'bg-brand-50',
    textColor: 'text-brand-500',
    btnClass: 'bg-brand-500 hover:bg-brand-600',
    avatarBg: 'bg-brand-500',
  },
  [ROLES.SUPERADMIN]: {
    label: 'Super Admin',
    badge: 'Super Admin Portal',
    icon: '🛡️',
    color: 'brand',       // reuse admin (brand) styling
    accent: '#2D5A27',
    lightBg: 'bg-brand-50',
    textColor: 'text-brand-500',
    btnClass: 'bg-brand-500 hover:bg-brand-600',
    avatarBg: 'bg-brand-500',
  },
  [ROLES.TEACHER]: {
    label: 'Teacher',
    badge: 'Teacher Portal',
    icon: '📚',
    color: 'teacher',
    accent: '#5B3A8C',
    lightBg: 'bg-teacher-50',
    textColor: 'text-teacher-500',
    btnClass: 'bg-teacher-500 hover:bg-teacher-600',
    avatarBg: 'bg-teacher-500',
  },
  [ROLES.STUDENT]: {
    label: 'Student',
    badge: 'Student Portal',
    icon: '🎓',
    color: 'student',
    accent: '#1A5276',
    lightBg: 'bg-student-50',
    textColor: 'text-student-500',
    btnClass: 'bg-student-500 hover:bg-student-600',
    avatarBg: 'bg-student-500',
  },
};

// ===== SIDEBAR NAVIGATION =====
export const SIDEBAR_NAV = {
  [ROLES.STUDENT]: [
    {
      title: 'Main',
      items: [
        { key: 'profile', label: 'My Profile', icon: 'User', path: '/student' },
        { key: 'results', label: 'My Results', icon: 'FileText', path: '/student/results' },
        { key: 'timetable', label: 'Timetable', icon: 'Calendar', path: '/student/timetable' },
        { key: 'class-tasks', label: 'Classwork/Homework', icon: 'ClipboardList', path: '/student/class-tasks' },
        { key: 'attendance', label: 'Attendance', icon: 'CheckCircle', path: '/student/attendance' },
      ],
    },
    {
      title: 'Finance',
      items: [
        { key: 'fee-history', label: 'Fee History', icon: 'Receipt', path: '/student/fee-history' },
        { key: 'purchases', label: 'My Purchases', icon: 'ShoppingBag', path: '/student/purchases' },
      ],
    },
  ],

  [ROLES.TEACHER]: [
    {
      title: 'Main',
      items: [
        { key: 'profile', label: 'My Profile', icon: 'User', path: '/teacher' },
        { key: 'students', label: 'My Students', icon: 'GraduationCap', path: '/teacher/students' },
        { key: 'timetable', label: 'Timetable', icon: 'Calendar', path: '/teacher/timetable' },
        { key: 'class-tasks', label: 'Classwork/Homework', icon: 'ClipboardList', path: '/teacher/class-tasks' },
      ],
    },
    {
      title: 'Actions',
      items: [
        { key: 'my-attendance', label: 'My Attendance', icon: 'CalendarCheck', path: '/teacher/my-attendance' },
        { key: 'upload-attendance', label: 'Upload Attendance', icon: 'CheckCircle', path: '/teacher/upload-attendance' },
        { key: 'upload-marks', label: 'Upload Marks', icon: 'FileText', path: '/teacher/upload-marks' },
      ],
    },
  ],

  [ROLES.ADMIN]: [
    {
      title: 'Overview',
      items: [
        { key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: '/admin' },
        { key: 'students', label: 'Students', icon: 'GraduationCap', path: '/admin/students' },
        { key: 'teachers', label: 'Teachers', icon: 'BookOpen', path: '/admin/teachers' },
        { key: 'reports', label: 'Student Reports', icon: 'FileText', path: '/admin/reports' },
        { key: 'student-attendance', label: 'Student Attendance', icon: 'CalendarCheck', path: '/admin/student-attendance' },
        { key: 'enquiries', label: 'Enquiries', icon: 'Inbox', path: '/admin/enquiries' },
        { key: 'visitors', label: 'Visitor Log', icon: 'DoorOpen', path: '/admin/visitors' },
      ],
    },
    {
      title: 'Attendance',
      items: [
        // Student-attendance upload is reached via the "Upload Attendance" button
        // on the Student Attendance page (/admin/student-attendance), so it no
        // longer needs its own sidebar tab. Route /admin/upload-attendance stays.
        { key: 'teacher-attendance', label: 'Teacher Attendance', icon: 'CheckCircle', path: '/admin/teacher-attendance' },
        { key: 'teacher-attendance-report', label: 'Attendance Report', icon: 'BarChart2', path: '/admin/teacher-attendance-report' },
      ],
    },
    {
      title: 'Finance',
      items: [
        { key: 'fee-individual', label: 'Individual Fee', icon: 'IndianRupee', path: '/admin/fee-individual' },
        { key: 'fee-bulk', label: 'Bulk Payment', icon: 'Banknote', path: '/admin/fee-bulk' },
        { key: 'fee-dues', label: 'Students with Dues', icon: 'AlertTriangle', path: '/admin/fee-dues' },
        { key: 'fee-classwise', label: 'Class-wise Report', icon: 'ClipboardList', path: '/admin/fee-classwise' },
        { key: 'transactions', label: 'Transactions', icon: 'ArrowLeftRight', path: '/admin/transactions' },
        { key: 'profit', label: 'Profit', icon: 'TrendingUp', path: '/admin/profit' },
        { key: 'staff', label: 'Staff', icon: 'Users', path: '/admin/staff' },
      ],
    },
    {
      title: 'Inventory',
      items: [
        { key: 'uniform', label: 'Uniform', icon: 'Shirt', path: '/admin/uniform' },
        { key: 'books', label: 'Books', icon: 'BookOpen', path: '/admin/books' },
        { key: 'expenditure', label: 'Expenditure', icon: 'Banknote', path: '/admin/expenditure' },
      ],
    },
    {
      title: 'Manage',
      items: [
        { key: 'session', label: 'Session Setup', icon: 'Settings2', path: '/admin/session' },
        { key: 'holidays', label: 'Holidays', icon: 'CalendarOff', path: '/admin/holidays' },
        { key: 'add-student', label: 'Add Student', icon: 'UserPlus', path: '/admin/add-student' },
        { key: 'add-teacher', label: 'Add Teacher', icon: 'UserPlus', path: '/admin/add-teacher' },
        { key: 'remove-student', label: 'Deactivate Student', icon: 'UserMinus', path: '/admin/remove-student' },
        { key: 'inactive-students', label: 'Inactive Students', icon: 'UserCheck', path: '/admin/inactive-students' },
      ],
    },
    {
      title: 'Website',
      items: [
        { key: 'website', label: 'Gallery & Notices', icon: 'Globe', path: '/admin/website' },
      ],
    },
  ],
};
