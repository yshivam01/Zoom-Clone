import { Link } from "react-router-dom";
import "../App.css";

export default function Landingpage() {
    return (
        <div className="landingPagecontainer">

            {/* Navbar */}
            <nav>
                <div className="navHeader">
                    <h2>📹 Apna Video Call</h2>
                </div>

                <div className="navlist">
                    <Link to="/auth">Join as Guest</Link>
                    <Link to="/auth">Register</Link>
                    <Link to="/auth" className="loginBtn">Login</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="landingMaincontainer">

                <div className="heroContent">

                    <span className="heroBadge">
                        ✨ Connect Anywhere, Anytime
                    </span>

                    <h1>
                        Connect with your
                        <span> Loved Ones.</span>
                    </h1>

                    <p>
                        Distance is just a number. Connect with your
                        friends, family and colleagues through high
                        quality video calls.
                    </p>

                    <div className="heroButtons">
                        <Link to="/auth" className="getStarted">
                            Get Started →
                        </Link>

                        <Link to="/auth" className="joinMeeting">
                            Join Meeting
                        </Link>
                    </div>

                    <div className="heroFeatures">
                        <div>
                            <span>✓</span> Free Video Calls
                        </div>

                        <div>
                            <span>✓</span> Secure Connection
                        </div>
                    </div>

                </div>

                {/* Right Image */}
                <div className="heroImage">

                    <div className="imageCard">
                        <img
                            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                            alt="People connecting through video calls"
                        />

                        <div className="imageOverlay">
                            <div className="onlineDot"></div>
                            <div>
                                <h4>Stay Connected</h4>
                                <p>Connecting people worldwide</p>
                            </div>
                        </div>
                    </div>

                    <div className="floatingCard">
                        <span>📞</span>
                        <div>
                            <h4>HD Video Calling</h4>
                            <p>Crystal clear communication</p>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
}