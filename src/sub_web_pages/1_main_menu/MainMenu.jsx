const show_logs = true;

if (show_logs)
{
    console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx");
}

import { useState, useEffect } from 'react';

import '../App.css';

// Import the home icon
import homeIcon from '../0_universal_assets/home_icon.svg';

// rotating fade in, fade out image element images
import redTriangle from "../0_universal_assets/shapes/red_triangle.png";
import greenSquare from "../0_universal_assets/shapes/green_square.png";
import blueCircle from "../0_universal_assets/shapes/blue_circle.png";

function MainMenu()
{
    if (show_logs === true)
    {
        console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenu")
    }

    // if you put this in global the program gets upset.
    const [darkMode, setDarkMode] = useState(true);

    // image index :-3
    const [imageIndex, setImageIndex] = useState(0);
    // the image slideshow fades in and out.
    const [imageVisible, setImageVisible] = useState(true);

    const mainMainRotatingSelectionOfImagePathsList =
        [
            redTriangle,
            greenSquare,
            blueCircle,
        ]

    useEffect(() => {

        // Wait 2.5 seconds before fading out
        const fadeOutTimer = setTimeout(() => {
            setImageVisible(false);
        }, 2500);

        // Wait 3 seconds before changing images
        const changeImageTimer = setTimeout(() => {

            // Move to the next image
            setImageIndex((previousIndex) =>
                (previousIndex + 1) % mainMainRotatingSelectionOfImagePathsList.length
            );

            // Make the new image visible
            setImageVisible(true);

        }, 3000);

        // Clean up timers when the image changes
        return () => {
            clearTimeout(fadeOutTimer);
            clearTimeout(changeImageTimer);
        };

    }, [imageIndex]);

    setTimeout(() => {
        setImageVisible(false);
    }, 2500);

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

                <div className="main_menu__image_slideshow">
                    <img
                        src={mainMainRotatingSelectionOfImagePathsList[imageIndex]}
                        alt={`Slideshow image ${imageIndex + 1}`}
                        className={`main_menu__image_slideshow__image ${
                            imageVisible ? "" : "hidden"
                        }`}
                    />
                </div>
            </div>

        </div>
    )
}

export default MainMenu
