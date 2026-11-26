import showLogs from "../1_reuseable_components/ShowLogs.js";
import ReactMarkdown from "react-markdown";

if (showLogs === true)
{
    console.log("src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclepdia.js");
}

import '../../App.css';
import NavigationBar from "../1_reuseable_components/NavigationBar.jsx";
import cybersecurity_encyclopedia_database from "../../../public/static_database_files/json_files/cybersecurity_encyclopedia_database.json";
import {useState} from "react";

async function getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton(
    elementParameter,
    indexParameter,
    setCyberSecurityEncyclopediaTermDescription,
    setCybersecurityEncyclopediaSelectedButtonIndex
)
{
    try
    {
        // Construct the URL to the Markdown file.
        const markdownFileURL =
            import.meta.env.BASE_URL +
            elementParameter.entry_description;

        if (showLogs === true)
        {
            console.log("src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclepdia.js --> getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton --> markdownFileURL =",markdownFileURL);
        }

        // Retrieve the Markdown file from the server.
        const response = await fetch(markdownFileURL);

        // Make sure the file was successfully retrieved.
        if (!response.ok)
        {
            throw new Error(
                "src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclopedia.jsx --> getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton --> Failed to retrieve Markdown file: " +
                response.status
            );
        }

        // Convert the response into ordinary text.
        const markdownText = await response.text();

        if (markdownText.trim().startsWith("<!doctype html>"))
        {
            throw new Error(
                "The requested Markdown file returned HTML instead."
            );
        }

        if (showLogs === true)
        {
            console.log("src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclepdia.js --> getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton --> markdownText =",markdownText);
        }

        // Update the displayed encyclopedia description.
        setCyberSecurityEncyclopediaTermDescription(markdownText);

        // Update the selected button.
        setCybersecurityEncyclopediaSelectedButtonIndex(
            indexParameter
        );
    }
    catch (error)
    {
        console.error(error);

        setCyberSecurityEncyclopediaTermDescription(
            "src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclopedia.jsx --> getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton --> Unable to load this encyclopedia entry."
        );
    }
}

function CyberSecurityEncyclopedia({ darkMode, setDarkMode })
{
    if (showLogs === true)
    {
        console.log("src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclepdia.js --> CyberSecurityEncyclopedia");
    }

    let [cybersecurityEncyclopediaTermDescription, setCyberSecurityEncyclopediaTermDescription] = useState("Text will show up here when you click a term on the left.");

    const [
        cybersecurityEncyclopediaSelectedButtonIndex,
        setCybersecurityEncyclopediaSelectedButtonIndex
    ] = useState(null);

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
                                    className={
                                        cybersecurityEncyclopediaSelectedButtonIndex === index
                                            ? "cybersecurity_encyclopedia__scrollable_term_selector_container__element cybersecurity_encyclopedia__scrollable_term_selector_container__element--selected"
                                            : "cybersecurity_encyclopedia__scrollable_term_selector_container__element"
                                    }
                                    key={index}
                                    id={"cybersecurity_encyclopedia_scrollable_container__element__name_button_" + index}
                                    onClick={() => getAndUpdateCybersecurityEncyclopediaEntryDescriptionAndButton(
                                        element,
                                        index,
                                        setCyberSecurityEncyclopediaTermDescription,
                                        setCybersecurityEncyclopediaSelectedButtonIndex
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
                    <ReactMarkdown>
                        {cybersecurityEncyclopediaTermDescription}
                    </ReactMarkdown>
                </div>

            </div>

        </div>
    )
}

export default CyberSecurityEncyclopedia;