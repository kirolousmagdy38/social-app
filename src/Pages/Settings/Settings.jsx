import { Card, CardBody, Input, Button } from "@heroui/react";
import { KeyRound, Eye, EyeOff } from "lucide-react";
import { useContext, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { passwordSchema } from "../../lib/validation/authSchema";
import { changePassword } from "../../services/authServices";
import { authContext } from "../../Contexts/AuthContext";
import { toast } from "react-toastify";

export default function ChangePasswordSection() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { setUserToken } = useContext(authContext);
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid, isDirty },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  

  async function onSubmit(body) {
    try {
      const { data } = await changePassword(body);
      setUserToken(data.token);
      toast.success("Password change successfully");
    } catch (error) {
      console.log(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
    finally{
      reset();
    }
  }
  return (
    <Card className="shadow-sm mx-auto max-w-4xl">
      <CardBody className="p-5 sm:p-6">
        {/* Header */}
        <div className="mb-5 flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f3ff] text-[#1877f2]">
            <KeyRound size={18} />
          </span>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Change Password
            </h1>
            <p className="text-sm text-slate-500">
              Keep your account secure by using a strong password.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Current Password */}
          <Controller
            name="currentPassword"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type={showCurrentPassword ? "text" : "password"}
                label="Current password"
                placeholder="Enter current password"
                isInvalid={!!errors.currentPassword}
                errorMessage={errors.currentPassword?.message}
                classNames={{
                  label: "text-sm font-bold text-slate-700",
                  input: "text-sm text-slate-800",
                  inputWrapper:
                    "border-slate-200 bg-slate-50 data-[hover=true]:bg-slate-50 group-data-[focus=true]:bg-white group-data-[focus=true]:border-[#1877f2]",
                }}
                endContent={
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="focus:outline-none"
                    tabIndex={-1}
                  >
                    {showCurrentPassword ? (
                      <EyeOff size={18} className="text-slate-400" />
                    ) : (
                      <Eye size={18} className="text-slate-400" />
                    )}
                  </button>
                }
              />
            )}
          />

          {/* New Password */}
          <Controller
            name="newPassword"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type={showNewPassword ? "text" : "password"}
                label="New password"
                placeholder="Enter new password"
                isInvalid={!!errors.newPassword}
                errorMessage={errors.newPassword?.message}
                classNames={{
                  label: "text-sm font-bold text-slate-700",
                  input: "text-sm text-slate-800",
                  inputWrapper:
                    "border-slate-200 bg-slate-50 data-[hover=true]:bg-slate-50 group-data-[focus=true]:bg-white group-data-[focus=true]:border-[#1877f2]",
                }}
                endContent={
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="focus:outline-none"
                    tabIndex={-1}
                  >
                    {showNewPassword ? (
                      <EyeOff size={18} className="text-slate-400" />
                    ) : (
                      <Eye size={18} className="text-slate-400" />
                    )}
                  </button>
                }
              />
            )}
          />

          {/* Confirm Password */}
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type={showConfirmPassword ? "text" : "password"}
                label="Confirm new password"
                placeholder="Re-enter new password"
                isInvalid={!!errors.confirmPassword}
                errorMessage={errors.confirmPassword?.message}
                classNames={{
                  label: "text-sm font-bold text-slate-700",
                  input: "text-sm text-slate-800",
                  inputWrapper:
                    "border-slate-200 bg-slate-50 data-[hover=true]:bg-slate-50 group-data-[focus=true]:bg-white group-data-[focus=true]:border-[#1877f2]",
                }}
                endContent={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="focus:outline-none"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} className="text-slate-400" />
                    ) : (
                      <Eye size={18} className="text-slate-400" />
                    )}
                  </button>
                }
              />
            )}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            color="primary"
            fullWidth
            isDisabled={!isValid || !isDirty}
            className="bg-[#1877f2] text-sm font-bold hover:bg-[#166fe5]"
          >
            Update password
          </Button>
        </form>
      </CardBody>
    </Card>
  );
}
