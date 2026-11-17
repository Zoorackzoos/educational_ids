
import '../App.css'

// Import the home icon
import homeIcon from '../0_universal_assets/home_icon.svg'

const show_logs = true

let darkModeSwitchToggle = true

function MainMenuDarkModeSwitch()
{
    if (show_logs === true)
    {
        console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenuDarkModeSwitch")
    }
    if (darkModeSwitchToggle === true)
    {
        darkModeSwitchToggle = false
        if (show_logs === true)
        {
            console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenuDarkModeSwitch --> darkModeSwitchToggle =",darkModeSwitchToggle)
        }
    }
    else
    {
        darkModeSwitchToggle = true
        if (show_logs === true)
        {
            console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenuDarkModeSwitch --> darkModeSwitchToggle =",darkModeSwitchToggle)
        }
    }
}

function MainMenu()
{
    if (show_logs === true)
    {
        console.log("src/sub_web_pages/1_main_menu/MainMenu.jsx --> MainMenu")
    }

    return (
        <div className="main_menu">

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

                    <label className="toggle_switch">
                        <input type="checkbox" defaultChecked />
                        <span
                            className="toggle_slider"
                            onClick={MainMenuDarkModeSwitch}
                        >
                        </span>
                    </label>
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
