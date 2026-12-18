import React, { useContext, useState } from 'react';
import withAuth from '../utils/withAuth';
import { useNavigate } from 'react-router-dom';
import "../App.css";

import {
    Button,
    IconButton,
    TextField
} from '@mui/material';

import RestoreIcon from '@mui/icons-material/Restore';
import LogoutIcon from '@mui/icons-material/Logout';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { AuthContext } from '../contexts/AuthContext';


function HomeComponent() {

    const navigate = useNavigate();

    const [meetingCode, setMeetingCode] = useState("");

    const { addToUserHistory } = useContext(AuthContext);


    // Join Meeting Function
    const handleJoinVideoCall = async () => {

        const code = meetingCode.trim();

        if (!code) {
            alert("Please enter Meeting Code");
            return;
        }

        try {
            await addToUserHistory(code);

            navigate(`/${code}`);

        } catch (error) {
            console.log(error);
            alert("Unable to join meeting. Please try again.");
        }
    };


    // Logout Function
    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/auth");
    };


    return (

        <div className="homePage">

            {/* NAVBAR */}

            <nav className="homeNavbar">

                <div className="homeLogo">
                    <VideoCallIcon />
                    <h2>Apna <span>Video Call</span></h2>
                </div>


                <div className="homeNavActions">

                    <Button
                        className="historyBtn"
                        onClick={() => navigate("/history")}
                        startIcon={<RestoreIcon />}
                    >
                        History
                    </Button>


                    <Button
                        className="logoutBtn"
                        onClick={handleLogout}
                        startIcon={<LogoutIcon />}
                    >
                        Logout
                    </Button>

                </div>

            </nav>


            {/* MAIN CONTENT */}

            <div className="meetContainer">

                {/* LEFT PANEL */}

                <div className="leftPanel">

                    <div className="welcomeBadge">
                        ✨ Welcome to Apna Video Call
                    </div>


                    <h1>
                        Connect with
                        <span> Everyone.</span>
                        <br />
                        Everywhere.
                    </h1>


                    <p className="meetingDescription">

                        Experience seamless video calling with
                        your friends, family and colleagues.
                        Stay connected from anywhere in the world.

                    </p>


                    {/* MEETING BOX */}

                    <div className="meetingBox">

                        <h3>Start or Join a Meeting</h3>

                        <p>
                            Enter your meeting code to connect with others.
                        </p>


                        <div className="meetingInput">

                            <TextField

                                fullWidth

                                value={meetingCode}

                                onChange={(e) =>
                                    setMeetingCode(e.target.value)
                                }

                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        handleJoinVideoCall();
                                    }
                                }}

                                label="Enter Meeting Code"

                                placeholder="Example: abc123"

                                variant="outlined"

                            />


                            <Button

                                variant="contained"

                                onClick={handleJoinVideoCall}

                                endIcon={<ArrowForwardIcon />}

                            >
                                Join Meeting

                            </Button>

                        </div>

                    </div>


                    {/* FEATURES */}

                    <div className="meetingFeatures">

                        <div>
                            <span>✓</span>
                            Free Video Calling
                        </div>

                        <div>
                            <span>✓</span>
                            Secure Connection
                        </div>

                    </div>

                </div>


                {/* RIGHT PANEL */}

                <div className="rightPanel">

                    <div className="videoImageCard">

                        <img
                            src="logo3.jpg"
                            alt="Video Calling"
                        />

                        <div className="imageBottomText">

                            <div className="onlineIndicator"></div>

                            <div>
                                <h4>Stay Connected</h4>

                                <p>
                                    Your world, one call away.
                                </p>
                            </div>

                        </div>

                    </div>


                    <div className="floatingMeetingCard">

                        <VideoCallIcon />

                        <div>
                            <h4>HD Video Calling</h4>

                            <p>Connect instantly</p>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}


export default withAuth(HomeComponent);