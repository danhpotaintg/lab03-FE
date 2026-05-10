import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register(){
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    
    const [formData, setFormData] = useState({
        login_name: "", 
        password: "", 
        password2: "",
        first_name: "", 
        last_name: "", 
        location: "",
        description: "", 
        occupation: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setError("");
        setSuccess("");

        if (formData.password !== formData.password2) {
        setError("Mật khẩu xác nhận không trùng khớp!");
        return;
        }

        if (!formData.login_name || !formData.password || !formData.first_name || !formData.last_name) {
        setError("Vui lòng điền đầy đủ thông tin bắt buộc (*)");
        return;
        }

        try {

        const res = await axios.post("https://rf26sk-8081.csb.app/admin/register", {
            login_name: formData.login_name,
            password: formData.password,
            first_name: formData.first_name,
            last_name: formData.last_name,
            location: formData.location,
            description: formData.description,
            occupation: formData.occupation
        });

        setSuccess("Đăng ký thành công tài khoản: " + res.data.login_name + "! Mời bạn chuyển sang tab đăng nhập.");

        setFormData({
            login_name: "",
            password: "",
            password2: "",
            first_name: "",
            last_name: "",
            location: "",
            description: "",
            occupation: ""
        });

        } catch (err) {
        console.error("Lỗi đăng ký:", err);
            setError(typeof err.response.data === "string" ? err.response.data : "Đăng ký tài khoản thất bại.");
        }
    };

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name] : value
        }))
    }

    return(
        <div style={{ padding: 20, maxWidth: 500, margin: "auto" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                <input placeholder="Username" name="login_name" value={formData.login_name} type="text" onChange={handleChange}/>
                <input placeholder="Password" name="password" value={formData.password} type="password" onChange={handleChange}/>
                <input placeholder="Confirmed Password" name="password2" value={formData.password2} type="password" onChange={handleChange}/>
                <input placeholder="First Name" name="first_name" value={formData.first_name} type="text" onChange={handleChange}/>
                <input placeholder="Last Name" name="last_name" value={formData.last_name} type="text" onChange={handleChange}/>
                <input placeholder="Location" name="location" value={formData.location} type="text" onChange={handleChange}/>
                <input placeholder="Description" name="description" value={formData.description} type="text" onChange={handleChange}/>
                <input placeholder="Occupation" name="occupation" value={formData.occupation} type="text" onChange={handleChange}/>
                <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>Register</button>
            </form>
            {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
            {success && <p style={{ color: "green", marginTop: 15, fontWeight: "bold", textAlign: "center" }}>{success}</p>}
        </div>
    );
}