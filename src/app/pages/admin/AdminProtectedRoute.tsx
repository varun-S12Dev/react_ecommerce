import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { checkIsAdmin } from "../../../lib/queries/admin";

export const AdminProtectedRoute = ({ children }: any) => {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);

        // only call abstraction layer
        const admin = await checkIsAdmin();

        setIsAdmin(!!admin);
      } catch (err) {
        console.error("Admin check failed:", err);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  /* -----------------------------
     LOADING UI
  ------------------------------*/
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">
            Verifying admin access...
          </p>
        </div>
      </div>
    );
  }

  /* -----------------------------
     BLOCK ACCESS
  ------------------------------*/
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  /* -----------------------------
     ALLOW
  ------------------------------*/
  return children;
};