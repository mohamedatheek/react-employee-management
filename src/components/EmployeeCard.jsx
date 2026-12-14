
function EmployeeCard({
  employeeImage,
  employeeName,
  employeeId,
  department,
  designation,
  salary,
  email,
  phone,
  experience,
  status,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 hover:shadow-xl transition-all duration-300">

      {/* Employee Profile */}
      <div className="flex items-center gap-4">

        <img
          src={employeeImage}
          alt={employeeName}
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>
          <h2 className="text-xl font-bold text-slate-800">
            {employeeName}
          </h2>

          <p className="text-sm text-slate-500">
            {employeeId}
          </p>
        </div>

      </div>

      {/* Department */}
      <div className="mt-5">
        <h3 className="text-blue-600 font-semibold">
          {designation}
        </h3>

        <p className="text-sm text-slate-500">
          {department} Department
        </p>
      </div>

      <hr className="my-4" />

      {/* Employee Details */}
      <div className="space-y-3 text-sm text-slate-600">

        <p>
          <b>Salary:</b> Rs. {Number(salary).toLocaleString("en-US")}
        </p>

        <p>
          <b>Experience:</b> {experience}
        </p>

        <p className="break-all">
          <b>Email:</b> {email}
        </p>

        <p>
          <b>Phone:</b> {phone}
        </p>

      </div>

      <hr className="my-4" />

      {/* Employee Status */}
      <div className="flex justify-between items-center">

        <span className="font-semibold text-sm">
          Status
        </span>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {status}
        </span>

      </div>

    </div>
  );
}

export default EmployeeCard;
