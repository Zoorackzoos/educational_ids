import showLogs from "../1_reuseable_components/ShowLogs.jsx";

if (showLogs === true)
{
    console.log("src/sub_web_pages/3_help_and_about/HelpAbout.jsx");
}

import NavigationBar from "../1_reuseable_components/NavigationBar.jsx";

function HelpAbout({ darkMode, setDarkMode })
{
    return (
        <div
            className="main_menu"
            data-theme={darkMode ? "dark" : "light"}
        >

            <NavigationBar
                title="Educatioinal ML Powered IDS - Help & About"
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <main>

                <h2>About This Application</h2>

                <p>
                    This application is an educational
                    machine learning powered intrusion
                    detection system.
                </p>

                <h2>How to Use</h2>

                <p>
                    Use the navigation menu to explore
                    the different features of this application.
                </p>

            </main>

        </div>
    );
}

export default HelpAbout;
