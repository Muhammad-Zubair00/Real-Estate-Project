import * as Yup from "yup"

export const validRegisteration = Yup.object({
    name: Yup.string().min(2).max(25).required("Please enter Your Name"),
    email: Yup.string().email().required("Please Enter your Email"),
    password: Yup.string().min(6).max(20).required("Please enter Password"),
    confirm_password: Yup.string().required("Please enter Confirm Password").oneOf([Yup.ref('password'), null], "Password must match"),
})