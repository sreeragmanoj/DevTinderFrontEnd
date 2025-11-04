import { useState } from "react";
import { Link } from "react-router-dom";
import { signupUser } from "../api/api";
import CitySearch from '../services/CitySearch'

const Signup = () => {
    const [city, setCity] = useState(null)
  const [form, setForm] = useState({ firstName: "", emailId: "", password: "", lastName: "", age: "", gender: "" });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

function handleCitySelect(selectedCity) {
    setCity(selectedCity)
}
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "age" ? Number(value) : value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    console.log("Signing up:", form);
    setLoading(true)
    setMessage('')
    try {
            const latitude = city?.lat
            const longitude = city.lng
            const payload = { ...form, longitude, latitude}
            console.log(payload)
            const response = await signupUser(payload)
            console.log("Signup success:", response.data)
            setMessage("Account created successfully")


    } catch (err){
        console.log(err)
        setMessage(err)
    } finally {
        setLoading(false)
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Create Account 🚀</h2>
        <form onSubmit={handleSignup} className="space-y-4">
          <input
            type="text"
            name="firstName"
            placeholder="Full Name"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={form.firstName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Full Name"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={form.lastName}
            onChange={handleChange}
          />
          <input
            type="email"
            name="emailId"
            placeholder="Email"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={form.emailId}
            onChange={handleChange}
          />
          <input
            type="number"
            name="age"
            placeholder="age"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={form.age}
            onChange={handleChange}
          />
          <input
            type="gender"
            name="gender"
            placeholder="gender"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={form.gender}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={form.password}
            onChange={handleChange}
          />
          <CitySearch onSelect= {handleCitySelect} />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-semibold py-3 rounded-md hover:bg-blue-600 transition"
          >
            Sign Up
          </button>
        </form>
         {message && <p className="text-center mt-3 text-sm text-gray-700">{message}</p>}
        <p className="text-sm text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 font-semibold hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
