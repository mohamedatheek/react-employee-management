
import EmployeeCard from "../components/EmployeeCard";

function Employees() {

  const employees = [
    {
      employeeName: "John David",
      employeeId: "EMP001",
      department: "IT",
      designation: "Frontend Developer",
      salary: "150000",
      email: "john@gmail.com",
      phone: "0771234567",
      experience: "3 Years",
      status: "Active",
    },
    {
      employeeName: "Sarah Wilson",
      employeeId: "EMP002",
      department: "Design",
      designation: "UI/UX Designer",
      salary: "140000",
      email: "sarah@gmail.com",
      phone: "0771234568",
      experience: "2 Years",
      status: "Active",
    },
    {
      employeeName: "Michael Brown",
      employeeId: "EMP003",
      department: "HR",
      designation: "HR Manager",
      salary: "180000",
      email: "michael@gmail.com",
      phone: "0771234569",
      experience: "5 Years",
      status: "Active",
    },
    {
      employeeName: "Emily Davis",
      employeeId: "EMP004",
      department: "Finance",
      designation: "Accountant",
      salary: "120000",
      email: "emily@gmail.com",
      phone: "0771234570",
      experience: "4 Years",
      status: "Inactive",
    },
    {
      employeeName: "Daniel Smith",
      employeeId: "EMP005",
      department: "IT",
      designation: "Backend Developer",
      salary: "200000",
      email: "daniel@gmail.com",
      phone: "0771234571",
      experience: "6 Years",
      status: "Active",
    },
    {
      employeeName: "Jessica Taylor",
      employeeId: "EMP006",
      department: "Marketing",
      designation: "Marketing Executive",
      salary: "110000",
      email: "jessica@gmail.com",
      phone: "0771234572",
      experience: "2 Years",
      status: "Active",
    },
    {
      employeeName: "David Johnson",
      employeeId: "EMP007",
      department: "IT",
      designation: "Software Engineer",
      salary: "220000",
      email: "david@gmail.com",
      phone: "0771234573",
      experience: "7 Years",
      status: "Active",
    },
    {
      employeeName: "Olivia Thomas",
      employeeId: "EMP008",
      department: "Administration",
      designation: "Admin Officer",
      salary: "95000",
      email: "olivia@gmail.com",
      phone: "0771234574",
      experience: "3 Years",
      status: "Inactive",
    },
  ];

  // Generate Employee Avatar
  function createAvatar(name, index) {

    const initials = name
      .split(" ")
      .map((word) => word[0])
      .join("");

    const colors = [
      ["#DBEAFE", "#1D4ED8"],
      ["#F3E8FF", "#7E22CE"],
      ["#DCFCE7", "#15803D"],
      ["#FFEDD5", "#C2410C"],
    ];

    const [background, foreground] =
      colors[index % colors.length];

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg"
           width="100" height="100">
        <circle cx="50" cy="50" r="50"
                fill="${background}"/>
        <text x="50" y="58"
              text-anchor="middle"
              font-family="Arial"
              font-size="30"
              font-weight="bold"
              fill="${foreground}">
          ${initials}
        </text>
      </svg>
    `;

    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees =
    employees.length - activeEmployees;

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-slate-900 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold">
            Employee Management
          </h1>

          <p className="text-slate-300 mt-2">
            Company Employee Directory
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-8">

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-blue-600">
            <p className="text-slate-500">
              Total Employees
            </p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {employees.length}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-green-600">
            <p className="text-slate-500">
              Active Employees
            </p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {activeEmployees}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-red-600">
            <p className="text-slate-500">
              Inactive Employees
            </p>
            <h2 className="text-3xl font-bold text-red-600 mt-2">
              {inactiveEmployees}
            </h2>
          </div>

        </div>

        {/* Employee List */}
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          All Employees
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {employees.map((employee, index) => (

            <EmployeeCard
              key={employee.employeeId}
              employeeImage={createAvatar(
                employee.employeeName,
                index
              )}
              employeeName={employee.employeeName}
              employeeId={employee.employeeId}
              department={employee.department}
              designation={employee.designation}
              salary={employee.salary}
              email={employee.email}
              phone={employee.phone}
              experience={employee.experience}
              status={employee.status}
            />

          ))}

        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 text-center py-5 mt-8">
        <p className="text-sm">
          Employee Management System | React Props
        </p>
      </footer>

    </div>
  );
}

export default Employees;
