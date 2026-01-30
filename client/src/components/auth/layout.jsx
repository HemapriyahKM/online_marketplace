import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full">
      {/* ✅ Sidebar (Visible only on large screens) */}
      <div className="hidden lg:flex items-center justify-center bg-black text-white w-1/2 px-12">
        <div className="max-w-md space-y-6 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight">Welcome to ECommerce Shopping</h1>
          <p className="text-lg">Find everything you need. Fast and easy.</p>
        </div>
      </div>

      {/* ✅ Main Content Area */}
      <div className="flex flex-1 items-center justify-center bg-gray-100 px-4 py-12 sm:px-6 lg:px-8">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
