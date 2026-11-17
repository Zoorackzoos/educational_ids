console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx")

import {useState} from "react";

import '../App.css'

// Import the home icon
import homeIcon from '../0_universal_assets/home_icon.svg'

const show_logs = true

function MainMenu()
{
    if (show_logs === true)
    {
        console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenu")
    }

    // if you put this in global the program gets upset.
    const [darkMode, setDarkMode] = useState(true);

    /*
    if you had
        onClick={setDarkMode(!darkMode)}
    instead of
        onClick={() => setDarkMode(!darkMode)}
    then it would cause a infinite rendering loop.
    I can only think because that onClick only accepts functions.
    So that's why you do a empty function
    and then whatever contains it.
     */
    return (
        <div
            className="main_menu"
            data-theme={darkMode ? "dark" : "light"}
        >

            {/* Navigation Bar */}
            <nav className="navigation_bar">

                <a href="/" className="home_button">
                    <img
                        src={homeIcon}
                        alt="Main Menu"
                    />
                </a>

                <h1>Educational ML powered IDS</h1>

                <div className="dark_mode">
                    <p>dark mode</p>
                    <button
                        className="toggle_switch_rectangle_background"
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle dark mode"
                        aria-pressed={darkMode}
                    >
                        <button
                            className="toggle_switch_circle_pin"
                            onClick={() => setDarkMode(!darkMode)}
                            aria-label="Toggle dark mode"
                            aria-pressed={darkMode}
                        >

                        </button>
                    </button>
                </div>

            </nav>

            {/* Main Menu Buttons */}
            <main className="main_menu_content">

                <button className="menu_button">
                    ML observation deck
                </button>

                <button className="menu_button">
                    Cybersecurity word encyclopedia
                </button>

                <button className="menu_button">
                    help &amp; about
                </button>

            </main>

        </div>
    )
}

export default MainMenu
