import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


export default function Login() {
  const [credentials, setcredentials] = useState({
    email: "anna@gmail.com",
    password: "Anna@123",
  });
  let navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5002/api/loginuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });
    const json = await response.json();
    console.log("Status:", response.status);
    console.log("Response:", json);
    console.log("credentials.email:", credentials.email);
    console.log("json:", json);

    if (!json.success) {
      alert(JSON.stringify(json));
    }
    if (json.success) {
      localStorage.setItem("userEmail", credentials.email);
      localStorage.setItem("authToken", json.authToken);
      navigate("/");
    }
  };
  const onChange = (event) => {
    // console.log("password",credentials.password);
    setcredentials({ ...credentials, [event.target.name]: event.target.value });
    // console.log("onChange event caused for password update",event.target.value);
  };

  return (
    <div>
      <div className="Container">
        <form onSubmit={handleSubmit}>
          <h1
            className="bg-gray text-success mx-1"
            style={{ textAlign: "center" }}
          >
            Login
          </h1>

          <hr />
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={credentials.email}
              onChange={onChange}
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
            <div id="emailHelp" className="form-text">
              We'll never share your email with anyone else.
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={credentials.password}
              onChange={onChange}
              id="exampleInputPassword1"
            />
          </div>

          <button type="submit" className="m-3 btn btn-primary">
            Submit
          </button>
          <Link to="/createuser" className="m-3 btn btn-danger">
            I'm a new user
          </Link>
        </form>
      </div>
    </div>
  );
}

//access below code for better UI and UX of Login page

// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// export default function Login() {
//   const [credentials, setcredentials] = useState({
//     email: "",
//     password: "",
//   });

//   let navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const response = await fetch("http://localhost:5002/api/loginuser", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         email: credentials.email,
//         password: credentials.password,
//       }),
//     });

//     const json = await response.json();

//     console.log("Status:", response.status);
//     console.log("Response:", json);

//     if (!json.success) {
//       alert(JSON.stringify(json));
//     }

//     if (json.success) {
//       localStorage.setItem("authToken", json.authToken);
//       console.log(localStorage.getItem("authToken"));
//       navigate("/");
//     }
//   };

//   const onChange = (event) => {
//     setcredentials({
//       ...credentials,
//       [event.target.name]: event.target.value,
//     });
//   };

//   return (
//     <>
//       <style>{`
//         .login-page {
//           min-height: 100vh;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           background: #0d0d0d;
//         }

//         .login-container {
//           width: 100%;
//           max-width: 450px;
//           padding: 30px;
//           background: #030000;
//           border-radius: 15px;
//           box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.15);
//         }

//         .login-title {
//           text-align: center;
//           color: #198754;
//           font-weight: bold;
//           margin-bottom: 15px;
//         }

//         .login-btn,
//         .signup-btn {
//           width: 100%;
//           margin-top: 10px;
//         }

//         .form-control:focus {
//           box-shadow: 0 0 5px rgba(25, 135, 84, 0.5);
//           border-color: #198754;
//         }
//       `}</style>

//       <div className="login-page">
//         <div className="login-container">
//           <form onSubmit={handleSubmit}>
//             <h1 className="login-title">Login</h1>

//             <hr />

//             <div className="mb-3">
//               <label
//                 htmlFor="exampleInputEmail1"
//                 className="form-label"
//               >
//                 Email address
//               </label>

//               <input
//                 type="email"
//                 className="form-control"
//                 name="email"
//                 value={credentials.email}
//                 onChange={onChange}
//                 id="exampleInputEmail1"
//                 aria-describedby="emailHelp"
//               />

//               <div id="emailHelp" className="form-text">
//                 We'll never share your email with anyone else.
//               </div>
//             </div>

//             <div className="mb-3">
//               <label
//                 htmlFor="exampleInputPassword1"
//                 className="form-label"
//               >
//                 Password
//               </label>

//               <input
//                 type="password"
//                 className="form-control"
//                 name="password"
//                 value={credentials.password}
//                 onChange={onChange}
//                 id="exampleInputPassword1"
//               />
//             </div>

//             <button
//               type="submit"
//               className="btn btn-primary login-btn"
//             >
//               Submit
//             </button>

//             <Link
//               to="/creatuser"
//               className="btn btn-danger signup-btn"
//             >
//               I'm a new user
//             </Link>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// }
