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
                <div
                    className="help_and_about_page__main_content"
                >
                    <p
                        className="help_and_about_page__text_container"
                    >
                        <h2>Educational ML Powered IDS</h2>
                        The Educational ML Powered IDS is a collaborative project produced by Henry Sweely, Bryce Kolc
                        and Duncan Holmes for their CSCE 469 - Secure Software Engineering college course. This project
                        uses machine learning and a GUI interface to educate people about how a computer connects to the
                        internet and what harmful connections look like.<br/>
                        <br/>
                        <h3>ML Observation Deck</h3>
                        The ML Observation Deck is where you can test our machine learning model to better
                        understand<br/>
                        what types of network traffic are dangerous and why. This comes with multiple views for
                        better<br/>
                        understanding.<br/>
                        <br/>
                        <h3>Cyber Security Word Encyclopedia</h3>
                        This is a digital encyclopedia for multiple cyber security vocabulary words explained by
                        both<br/>
                        the team and quotes from cited reliable sources.<br/>
                        <br/>
                        <h3>Help Page</h3>
                        This is where you are now. This explains the purpose of the different screens on this<br/>
                        application.<br/>
                        <br/>
                        You can contact the Educational ML Powered IDS team though their emails here:<br/>
                        exmapleemail@yahoo.com<br/>
                    </p>
                </div>
            </main>

        </div>
    );
}

export default HelpAbout;
