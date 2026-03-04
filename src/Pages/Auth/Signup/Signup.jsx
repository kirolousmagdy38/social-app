import { Input, Select, SelectItem, Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaMars,
  FaVenus,
  FaTransgender,
} from "react-icons/fa";
import { registerSchema } from "../../../lib/validation/authSchema";
import { EyeSlashFilledIcon } from "../../../components/Password/EyeSlashFilledIcon";
import { EyeFilledIcon } from "../../../components/Password/EyeFilledIcon";
import { useContext, useState } from "react";
import { registerUser } from "../../../services/authServices";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { VscMention } from "react-icons/vsc";
import { authContext } from "../../../Contexts/AuthContext";
export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onSubmit",
    reValidateMode: "onChange",
    resolver: zodResolver(registerSchema),

    defaultValues: {
      name: "",
      username:"",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "gender",
    },
  });

  const {setUserToken}=useContext(authContext);
  async function submit(body) {
    try {
      let {data} = await registerUser(body);
      setUserToken(data.token);
      toast.success("Success Registration");
  
    } catch (error) {
      console.log(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );

      toast.error(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
  }
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <>
      <div className="flex justify-center items-center p-10">
        <form
          onSubmit={handleSubmit(submit)}
          className="w-full bg-white max-w-lg mx-auto p-8 rounded-2xl shadow space-y-5"
        >
          <header className="text-center space-y-2">
            <h2 className="text-3xl font-bold">Create account</h2>
            <p>
              Already have an account?{" "}
              <Link className="text-blue-400" to={"/login"}>
                Sign in
              </Link>
            </p>
          </header>

          <div className="social-btns flex items-center gap-3 ">
            <button
              className="btn hover:scale-105 transition-transform duration-200 flex items-center bg-gray-100/50 
                justify-center gap-4 cursor-pointer px-4 py-2 border-2 rounded-xl border-gray-50 flex-1"
            >
              <svg
                data-prefix="fab"
                data-icon="google"
                className="svg-inline--fa fa-google text-red-500 w-4 h-4"
                role="img"
                viewBox="0 0 512 512"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M500 261.8C500 403.3 403.1 504 260 504 122.8 504 12 393.2 12 256S122.8 8 260 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9c-88.3-85.2-252.5-21.2-252.5 118.2 0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9l-140.8 0 0-85.3 236.1 0c2.3 12.7 3.9 24.9 3.9 41.4z"
                ></path>
              </svg>
              <span>Google</span>
            </button>

            <button
              className="flex justify-center items-center gap-4 cursor-pointer
                 px-4 py-2  rounded-xl  btn bg-blue-500 text-white hover:scale-105 transition-transform duration-200 flex-1"
            >
              <svg
                data-prefix="fab"
                data-icon="facebook-f"
                className="svg-inline--fa fa-facebook-f w-3"
                role="img"
                viewBox="0 0 320 512"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M80 299.3l0 212.7 116 0 0-212.7 86.5 0 18-97.8-104.5 0 0-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 .4 37 1.2l0-88.7C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4l0 42.1-66 0 0 97.8 66 0z"
                ></path>
              </svg>
              <span>Facebook</span>
            </button>
          </div>

          <div
            className="separator text-gray-400 text-sm relative text-center 
        after:w-1/3 after:h-px after:bg-linear-to-r
        after:from-transparent after:via-gray-400/40 after:to-transparent 
        after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 
        before:w-1/3 before:h-px before:bg-linear-to-r
        before:from-transparent before:via-gray-400/40 before:to-transparent 
        before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2"
          >
            or continue with email
          </div>

          <div className="form-controls space-y-4">
            <Input
              {...register("name")}
              startContent={<FaUser className="text-gray-400 w-4 h-4" />}
              placeholder="Enter your full name"
              label="Full Name"
              autoComplete="username"
              isInvalid={!!errors.name}
              errorMessage={errors.name?.message}
            />
              {/* User Name  */}
            <Input
              {...register("username")}
              startContent={<VscMention  className="text-gray-400 w-4 h-4" />}
              placeholder="Username  (optional)"
              label="User Name"
              type="text"
             
              isInvalid={!!errors.username}
              errorMessage={errors.username?.message}
            />

            {/* Email */}
            <Input
              {...register("email")}
              startContent={<FaEnvelope className="text-gray-400 w-4 h-4" />}
              placeholder="name@example.com"
              label="Email Address"
              type="email"
              autoComplete="email"
              isInvalid={!!errors.email}
              errorMessage={errors.email?.message}
            />

            {/* Password */}
            <Input
              {...register("password")}
              startContent={<FaLock className="text-gray-400 w-4 h-4" />}
              placeholder="Create a strong password"
              label="Password"
              autoComplete="new-password"
              isInvalid={!!errors.password}
              type={isVisible ? "text" : "password"}
              errorMessage={errors.password?.message}
              endContent={
                <button
                  aria-label="toggle password visibility"
                  className="focus:outline-solid outline-transparent"
                  type="button"
                  onClick={toggleVisibility}
                >
                  {isVisible ? (
                    <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                  ) : (
                    <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                  )}
                </button>
              }
            />

            {/* Confirm Password */}
            <Input
              {...register("rePassword")}
              startContent={<FaLock className="text-gray-400 w-4 h-4" />}
              placeholder="Confirm your password"
              label="Confirm Password"
              isInvalid={!!errors.rePassword}
              errorMessage={errors.rePassword?.message}
              type={isVisible ? "text" : "password"}
              endContent={
                <button
                  aria-label="toggle password visibility"
                  className="focus:outline-solid outline-transparent"
                  type="button"
                  onClick={toggleVisibility}
                >
                  {isVisible ? (
                    <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                  ) : (
                    <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                  )}
                </button>
              }
            />

            {/* Date + Gender */}
            <div className="flex gap-3 items-center justify-center">
              <Input
                type="date"
                {...register("dateOfBirth")}
                label="Date of Birth"
                className="flex-1"
                isInvalid={!!errors.dateOfBirth}
                errorMessage={errors.dateOfBirth?.message}
              />

              <Select
                label=" gender"
                className="flex-1 "
                startContent={<FaTransgender className="mr-2" />}
                {...register("gender")}
                isInvalid={!!errors.gender}
                errorMessage={errors.gender?.message}
              >
                <SelectItem
                  key="gender"
                  value="gender"
                  startContent={<FaTransgender />}
                >
                  Select a gender
                </SelectItem>
                <SelectItem key="male" value="male" startContent={<FaMars />}>
                  Male
                </SelectItem>
                <SelectItem
                  key="female"
                  value="female"
                  startContent={<FaVenus className="mr-2" />}
                >
                  Female
                </SelectItem>
              </Select>
            </div>
          </div>
          {/* Submit Button */}
          <Button
            isLoading={isSubmitting}
            type="submit"
            className="w-full py-3 bg-linear-to-r from-blue-600 to-blue-400 text-white font-bold rounded-xl hover:scale-105 transition-transform"
          >
            Create Account
          </Button>
        </form>
      </div>
    </>
  );
}
