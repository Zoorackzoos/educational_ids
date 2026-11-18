import showLogs from "../1_reuseable_components/ShowLogs.jsx";

if (showLogs === true)
{
    console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx");
}

import { useState, useEffect } from 'react';

import '../App.css';

import NavigationBar from "../1_reuseable_components/NavigationBar.jsx";
import ImageSlideshow from "./ImageSlideshow.jsx";

function MainMenu()
{
    if (showLogs === true)
    {
        console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenu")
    }

    // if you put this in global the program gets upset.
    const [darkMode, setDarkMode] = useState(true);

    return (
        <div
            className="main_menu"
            data-theme={darkMode ? "dark" : "light"}
        >

            {/* Navigation Bar */}
            <NavigationBar
                title="Educational ML powered IDS"
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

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

                {/* Image Slideshow */}
                <ImageSlideshow />

            </div>

        </div>
    )
}

export default MainMenu
