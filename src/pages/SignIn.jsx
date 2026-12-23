import React, { useContext, useState } from "react";
import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignIn from "../components/Fragments/FormSignIn";
import { loginService } from "../services/authService";
import { AuthContext } from "../context/authContext";

function SignIn() {
    const { login } = useContext(AuthContext);
    const [msg, setMsg] = useState("");

    const handleLogin = async (email, password) => {
        try {
            setMsg("");
            const { refreshToken } = await loginService(email, password);

            login(refreshToken);
        } catch (err) {
            console.error(err.msg);
            setMsg(err?.msg || "Login failed");
        }
    };

    return (
        <AuthLayout>
            <FormSignIn onSubmit={handleLogin} />
            {msg && (
                <div className="mt-4 p-3 rounded-md bg-special-red text-white text-center text-sm">
                    {msg}
                </div>
            )}
        </AuthLayout>
    );
}

export default SignIn;