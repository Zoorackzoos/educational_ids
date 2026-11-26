import showLogs from "../1_reuseable_components/ShowLogs.js";

if (showLogs === true)
{
    console.log("src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclepdia.js");
}

import '../../App.css';
import NavigationBar from "../1_reuseable_components/NavigationBar.jsx";
import cybersecurity_encyclopedia_database from "../../../static_database_files/json_files/cybersecurity_encyclopedia_database.json";
import {useState} from "react";

function getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton(
    elementParameter,
    indexParameter,
    setCyberSecurityEncyclopediaTermDescription,
    buttonID
)
{
    if (showLogs === true)
    {
        console.log("src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclepdia.js --> getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton");
    }

    let buttonElement = document.getElementById(buttonID);
    
    setCyberSecurityEncyclopediaTermDescription(elementParameter.entry_description);
    // if i do this way i also need to make every element of this className to be set to their normal css values
    // and if i'm doing that i might as well use fancy pants ract class stuff
    buttonElement.style.backgroundColor = "blue";
}

function CyberSecurityEncyclopedia({ darkMode, setDarkMode })
{
    if (showLogs === true)
    {
        console.log("src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclepdia.js --> CyberSecurityEncyclopedia");
    }

    let [cybersecurityEncyclopediaTermDescription, setCyberSecurityEncyclopediaTermDescription] = useState("Text will show up here when you click a term on the left.");
    // idk where to put this =(
    let [cybersecurityEncyclopediaButtonHighlightBool,
        setCybersecurityEncyclopediaButtonHighlightBool] = useState(true);

    return (
        <div
            className="universal_parent_div"
            data-theme={darkMode ? "dark" : "light"}
        >
            <NavigationBar
                title="Educatioinal ML Powered IDS - CyberSecurity Encyclepdia"
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <div
                className="cybersecurity_encyclopedia__main_content_div"
            >
                {/* leftwards encyclopedia entry */}
                <div
                    className="cybersecurity_encyclopedia__scrollable_term_selector_container"
                >
                    {
                        cybersecurity_encyclopedia_database.map((element,index) =>
                            (
                                <button
                                    className="cybersecurity_encyclopedia__scrollable_term_selector_container__element"
                                    key={index}
                                    id={"cybersecurity_encyclopedia_scrollable_container__element__name_button_" + index}
                                    onClick={() => getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton(
                                        element,
                                        index,
                                        setCyberSecurityEncyclopediaTermDescription,
                                        "cybersecurity_encyclopedia_scrollable_container__element__name_button_" + index
                                    )}
                                >
                                    {element.entry_title}
                                </button>
                            )
                        )
                    }
                </div>

                {/* rightward encyclopedia entry explanation */}
                <div
                    className="cybersecurity_encyclopedia__term_description_container"
                >
                    {cybersecurityEncyclopediaTermDescription}
                </div>

            </div>

        </div>
    )
}

export default CyberSecurityEncyclopedia;