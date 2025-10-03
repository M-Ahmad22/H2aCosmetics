import CommonForm from "@/components/common/CommonForm";
import { useToast } from "@/hooks/use-toast";
import { loginFormControls } from "@/config";
import { loginUser } from "@/store/auth-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
  email: "",
  password: "",
};

function AuthLogin() {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { toast } = useToast();
  const navigate = useNavigate();

  async function onSubmit(event) {
    event.preventDefault();

    if (!formData.email || !formData.password) {
      toast({
        title: "Please enter both email and password",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    const data = await dispatch(loginUser(formData));
    if (data?.payload?.success) {
      toast({ title: data?.payload?.message });

      // Redirect based on role
      if (data?.payload?.user?.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/shop/home");
      }
    } else {
      toast({
        title: data?.payload?.message || "Login failed",
        variant: "destructive",
      });
    }

    setLoading(false);
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-9  p-3">
      <div className="text-center my-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Sign in to your account
        </h1>
      </div>
      <CommonForm
        formControls={loginFormControls}
        buttonText={loading ? "Signing in..." : "Sign In"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
        disabled={loading}
      />
    </div>
  );
}

export default AuthLogin;
