import React, { useState } from 'react'
import apiClient from '../axios/axios'

function Register() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        password2: ""
    })
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    function change(e) {
        const { name, value } = e.target;

        setForm({ ...form, [name]: value })
    }

    async function createUser() {
        setError("")
        if (form.password.length < 8) {
            setError("Пароль кеминде 8 символдон турушу керек!")
            return;
        }

        if (form.password !== form.password2) {
            setError("Паролдор бир-бирине дал келген жок!")
            return;
        }

        setLoading(true)
        try {
            const res = await apiClient.post('/auth/register/', form)

            alert("Ok")
            console.log(res);

            const token = res.data.tokens
            localStorage.setItem("access", token.access)
            localStorage.setItem("refresh", token.refresh)

        } catch (error) {
            console.log(error, "Катталуудан ката кетти");

        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            {error && <h5>{error}</h5>}
            <div className='form'>
                <input value={form.username} onChange={change} type="text" name="username" />
                <input value={form.email} onChange={change} type="text" name="email" />
                <input value={form.password} onChange={change} type="password" name="password" />
                <input value={form.password2} onChange={change} type="password" name="password2" />
                <button onClick={createUser}>{loading ? "...Loading" : "Register"}</button>
            </div>
        </div>
    )
}

export default Register
