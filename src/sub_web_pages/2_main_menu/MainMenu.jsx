import showLogs from "../1_reuseable_components/ShowLogs.js";

if (showLogs === true)
{
    console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx");
}

import { Link } from 'react-router-dom';

import '../../App.css';
import NavigationBar from "../1_reuseable_components/NavigationBar.jsx";
import ImageSlideshow from "./ImageSlideshow.jsx";
import {
    cyberSecurityEncyclopediaPageString,
    helpAndAboutPageString,
    mlObservationDeckPageString
} from "../1_reuseable_components/PageNameVars.js";

function MainMenu({ darkMode, setDarkMode })
{
    if (showLogs === true)
    {
        console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenu");
    }

    return (
        <div
            className="universal_parent_div"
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

                    <Link
                        to={mlObservationDeckPageString}
                        className="main_menu__main_content__page_buttons__button"
                    >
                        ML observation deck
                    </Link>

                    <Link
                        to={cyberSecurityEncyclopediaPageString}
                        className="main_menu__main_content__page_buttons__button"
                    >
                        Cybersecurity word encyclopedia
                    </Link>

                    <Link
                        to={helpAndAboutPageString}
                        className="main_menu__main_content__page_buttons__button"
                    >
                        help &amp; about
                    </Link>

                </main>

                {/* Image Slideshow */}
                <ImageSlideshow />

            </div>

        </div>
    )
}

export default MainMenu
