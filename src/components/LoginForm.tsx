import { Link } from "react-router-dom";
import LoginLeft from "./LoginLeft";
import { ArrowLeftIcon } from "lucide-react";

const LoginForm = ({role,title,subtitle}) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <LoginLeft />
      <div className="w-full max-w-md animate-fade-in">
        <Link to="/login" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm mb-10 transitions-colors">
          <ArrowLeftIcon size={16} /> Back to Login Portals
        </Link>
      </div>
    </div>
  )
}

export default LoginForm