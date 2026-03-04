import * as zod from "zod";

export const registerSchema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is Required")
      .min(3, "Name must be at least 3 characters")
      .max(50, "Name must be at most 50 characters"),
    username: zod.string().optional().default(""),
    email: zod.string().nonempty("Email is Required").email("Email is invalid"),
    password: zod
      .string()
      .nonempty("Password is Required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).{8,}$/,
        `Password should be at least eight characters, at least one upper case English letter,
         one lower case English letter, one number and one special character`,
      ),
    rePassword: zod.string().nonempty("Confirm Password is Required"),
    dateOfBirth: zod
      .string()
      .nonempty("Date of Birth is Required")
      .refine((selectedDate) => {
        const today = new Date();
        const birthDate = new Date(selectedDate);

        let age = today.getFullYear() - birthDate.getFullYear();

        const monthDiff = today.getMonth() - birthDate.getMonth();
        const dayDiff = today.getDate() - birthDate.getDate();
        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
          age--;
        }

        return age >= 18;
      }, "Age not Allowed less than 18 Years"),

    gender: zod
      .string()
      .nonempty("Gender is Required")
      .refine((val) => val === "male" || val === "female", {
        message: "Gender must be Male or Female",
      }),
  })
  .refine((data) => data.password == data.rePassword, {
    message: "Password and Confirm Password should be the same",
    path: ["rePassword"],
  });

export const LoginSchema = zod.object({
  email: zod.string().nonempty("Email is Required").email("Email is invalid"),
  password: zod
    .string()
    .nonempty("Password is Required")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).{8,}$/,
      `Password should be at least eight characters, at least one upper case English letter,
         one lower case English letter, one number and one special character`,
    ),
});

export const passwordSchema = zod
  .object({
    currentPassword: zod.string().min(1, "Current password is required"),
    newPassword: zod
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).{8,}$/,
        `Password should be at least eight characters, at least one upper case English letter,
         one lower case English letter, one number and one special character`,
      ),
    confirmPassword: zod.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  });
