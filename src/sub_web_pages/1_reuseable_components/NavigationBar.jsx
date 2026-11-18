import showLogs from "./ShowLogs.jsx";

if (showLogs === true)
{
    console.log("src/sub_web_pages/1_reuseable_components/NavigationBar.js");
}

import '../../App.css';
import homeIcon from "../0_universal_assets/home_icon.svg";

function NavigationBar({ title, darkMode, setDarkMode })
{
    return (
        <nav className="navigation_bar">

            <a href="/" className="home_button">
                <img
                    src={homeIcon}
                    alt="Main Menu"
                />
            </a>

            <h1>{title}</h1>

            <div className="dark_mode">

                <p>dark mode</p>

                <button
                    className="toggle_switch_rectangle_background"
                    onClick={() => setDarkMode(!darkMode)}
                    aria-label="Toggle dark mode"
                    aria-pressed={darkMode}
                >
                    <span className="toggle_switch_circle_pin"></span>
                </button>

            </div>

        </nav>
    );
}

export default NavigationBar;
