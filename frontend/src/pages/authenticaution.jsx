import React from 'react';

import {
    Avatar,
    Button,
    TextField,
    Box,
    Typography,
    Snackbar,
    IconButton,
    InputAdornment
} from '@mui/material';

import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import VideocamIcon from '@mui/icons-material/Videocam';

import { AuthContext } from '../contexts/AuthContext';

import '../App.css';


export default function Authentication() {

    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [name, setName] = React.useState("");

    const [error, setError] = React.useState("");
    const [message, setMessage] = React.useState("");

    const [formState, setFormState] = React.useState(0);

    const [open, setOpen] = React.useState(false);

    const [showPassword, setShowPassword] = React.useState(false);

    const [loading, setLoading] = React.useState(false);

    const { handleRegister, handleLogin } =
        React.useContext(AuthContext);


    // LOGIN / REGISTER FUNCTION

    const handleAuth = async (e) => {

        e.preventDefault();

        setError("");

        if (!username.trim() || !password.trim()) {
            setError("Please enter username and password");
            return;
        }

        if (formState === 1 && !name.trim()) {
            setError("Please enter your full name");
            return;
        }

        try {

            setLoading(true);

            if (formState === 0) {

                await handleLogin(username.trim(), password);

            } else {

                const result = await handleRegister(
                    name.trim(),
                    username.trim(),
                    password
                );

                setMessage(result || "Registration successful!");

                setOpen(true);

                setUsername("");
                setPassword("");
                setName("");

                setFormState(0);

            }

        } catch (err) {

            console.log(err);

            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                "Something went wrong. Please try again.";

            setError(errorMessage);

        } finally {

            setLoading(false);

        }

    };


    // CHANGE FORM

    const changeForm = (state) => {

        setFormState(state);

        setError("");

        setUsername("");
        setPassword("");
        setName("");

    };


    return (

        <div className="authPage">

            {/* LEFT SIDE */}

            <div className="authLeft">

                <div className="authBrand">

                    <VideocamIcon />

                    <h2>
                        Apna <span>Video Call</span>
                    </h2>

                </div>


                <div className="authLeftContent">

                    <span className="authBadge">
                        ✨ Connect Without Limits
                    </span>


                    <h1>
                        Bringing People
                        <span> Closer Together.</span>
                    </h1>


                    <p>
                        Connect with your friends, family and
                        colleagues through seamless HD video calls.
                        Anytime, Anywhere.
                    </p>


                    <div className="authIllustration">

                        <img
                            src="/logo3.jpg"
                            alt="Apna Video Call"
                        />

                    </div>


                    <div className="authFeatures">

                        <span>✓ HD Video Calls</span>

                        <span>✓ Secure Meetings</span>

                        <span>✓ Easy Connection</span>

                    </div>

                </div>


                <div className="authFooter">
                    © 2026 Apna Video Call. All rights reserved.
                </div>

            </div>


            {/* RIGHT SIDE */}

            <div className="authRight">

                <div className="authCard">

                    <Avatar className="authAvatar">
                        <LockOutlinedIcon />
                    </Avatar>


                    <Typography
                        variant="h4"
                        className="authTitle"
                    >
                        {formState === 0
                            ? "Welcome Back!"
                            : "Create Account"}
                    </Typography>


                    <Typography className="authSubtitle">

                        {formState === 0
                            ? "Login to continue your video meetings."
                            : "Register to start connecting with people."}

                    </Typography>


                    {/* SIGN IN / SIGN UP */}

                    <div className="authTabs">

                        <button

                            className={
                                formState === 0
                                    ? "activeTab"
                                    : ""
                            }

                            onClick={() => changeForm(0)}

                        >
                            Sign In

                        </button>


                        <button

                            className={
                                formState === 1
                                    ? "activeTab"
                                    : ""
                            }

                            onClick={() => changeForm(1)}

                        >
                            Sign Up

                        </button>

                    </div>


                    {/* FORM */}

                    <Box
                        component="form"
                        onSubmit={handleAuth}
                        className="authForm"
                    >

                        {formState === 1 && (

                            <TextField

                                fullWidth

                                label="Full Name"

                                placeholder="Enter your full name"

                                value={name}

                                onChange={(e) =>
                                    setName(e.target.value)
                                }

                            />

                        )}


                        <TextField

                            fullWidth

                            label="Username"

                            placeholder="Enter your username"

                            value={username}

                            onChange={(e) =>
                                setUsername(e.target.value)
                            }

                        />


                        <TextField

                            fullWidth

                            label="Password"

                            placeholder="Enter your password"

                            type={showPassword ? "text" : "password"}

                            value={password}

                            onChange={(e) =>
                                setPassword(e.target.value)
                            }

                            InputProps={{

                                endAdornment: (

                                    <InputAdornment position="end">

                                        <IconButton

                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }

                                            edge="end"

                                        >

                                            {showPassword
                                                ? <VisibilityOff />
                                                : <Visibility />
                                            }

                                        </IconButton>

                                    </InputAdornment>

                                )

                            }}

                        />


                        {/* ERROR */}

                        {error && (

                            <div className="authError">
                                {error}
                            </div>

                        )}


                        {/* SUBMIT BUTTON */}

                        <Button

                            type="submit"

                            fullWidth

                            variant="contained"

                            disabled={loading}

                            className="authSubmitBtn"

                        >

                            {loading
                                ? "Please wait..."
                                : formState === 0
                                    ? "Login to Account →"
                                    : "Create Account →"
                            }

                        </Button>


                    </Box>


                    <div className="authBottomText">

                        {formState === 0
                            ? "Don't have an account?"
                            : "Already have an account?"
                        }


                        <button
                            onClick={() =>
                                changeForm(formState === 0 ? 1 : 0)
                            }
                        >

                            {formState === 0
                                ? " Sign Up"
                                : " Sign In"
                            }

                        </button>

                    </div>

                </div>

            </div>


            {/* SUCCESS MESSAGE */}

            <Snackbar

                open={open}

                autoHideDuration={4000}

                onClose={() => setOpen(false)}

                message={message}

            />

        </div>

    );

}