const LoginLeft = () => {
  return (
    <div className="hidden md:flex w-1/2 bg-indigo-950 relative overflow-hidden border-r border-slate-200 text-white">
      <div className="absolute -top-30 -left-30 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>
      <div className="relativ z-10 flex flex-col justify-center items-start h-full w-full p-12 lg:p-20">
        <h1 className="text-4xl lg:text-5xl font-medium text-white mb-6 leading-tight tracking-tight">
          Employee <br /> Management System
          <p className="text-slate-400 text-lg max-w-md leading-relaxed">
            One stop solution for your employee management needs. Be it
            attendance, leave management, or employee payroll, we've got you
            covered.
          </p>
        </h1>
      </div>
    </div>
  );
};

export default LoginLeft;
