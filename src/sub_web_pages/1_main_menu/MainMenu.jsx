console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx")

import {useState} from "react";

import '../App.css';

// Import the home icon
import homeIcon from '../0_universal_assets/home_icon.svg';

// rotating fade in, fade out image element images
import redTriangle from "../0_universal_assets/shapes/red_triangle.png";
import greenSquare from "../0_universal_assets/shapes/green_square.png";
import blueCircle from "../0_universal_assets/shapes/blue_circle.png";

const show_logs = true

function MainMenu()
{
    if (show_logs === true)
    {
        console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenu")
    }

    // if you put this in global the program gets upset.
    const [darkMode, setDarkMode] = useState(true);

    const mainMainRotatingSelectionOfImagePathsList =
        [
            redTriangle,
            greenSquare,
            blueCircle,
        ]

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
                        <span
                            className="toggle_switch_circle_pin"
                            onClick={() => setDarkMode(!darkMode)}
                            aria-label="Toggle dark mode"
                            aria-pressed={darkMode}
                        >

                        </span>
                    </button>
                </div>

            </nav>

            <div className="main_menu__main_content">
                {/* Main Menu Buttons */}
                <main className="main_menu__main_content__page_buttons">

                    <button className="main_menu__main_content__page_buttons__button">
                        ML observation deck
                    </button>

                    <button className="main_menu__main_content__page_buttons__button">
                        Cybersecurity word encyclopedia
                    </button>

                    <button className="main_menu__main_content__page_buttons__button">
                        help &amp; about
                    </button>

                </main>

                <img
                    src={mainMainRotatingSelectionOfImagePathsList[0]} alt="First image"
                    className="main_menu__image_slideshow"
                />
            </div>

        </div>
    )
}

export default MainMenu
