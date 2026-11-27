import showLogs from "../1_reuseable_components/ShowLogs.js";

if (showLogs === true)
{
    console.log("src/sub_web_pages/4_cybersecurity_encylepdia/CyberSecurityEncyclepdia.js");
}

import '../../App.css';
import NavigationBar from "../1_reuseable_components/NavigationBar.jsx";
import {useState} from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

const modules = import.meta.glob("/src/content/encyclopedia/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
});

/* Claude made this. I hate regex */
const entries = Object.entries(modules)
    .map(([path, text]) => {
        const slug = path.split("/").pop().replace(".md", "");
        const title = text.match(/^#\s+(.+)$/m)?.[1] ?? slug;
        return { slug, title, text };
    })
    .sort((a, b) => a.title.localeCompare(b.title));

function CyberSecurityEncyclopedia({ darkMode, setDarkMode })
{
    const [selectedSlug, setSelectedSlug] = useState(null);
    const selected = entries.find(e => e.slug === selectedSlug);

    return (
        <div className="universal_parent_div" data-theme={darkMode ? "dark" : "light"}>
            <NavigationBar
                title="Educatioinal ML Powered IDS - CyberSecurity Encyclepdia"
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <div className="cybersecurity_encyclopedia__main_content_div">
                <div className="cybersecurity_encyclopedia__scrollable_term_selector_container">
                    {entries.map(e => (
                        <button
                            key={e.slug}
                            className={
                                "cybersecurity_encyclopedia__scrollable_term_selector_container__element" +
                                (e.slug === selectedSlug ? " cybersecurity_encyclopedia__scrollable_term_selector_container__element--selected" : "")
                            }
                            onClick={() => setSelectedSlug(e.slug)}
                        >
                            {e.title}
                        </button>
                    ))}
                </div>

                <div className="cybersecurity_encyclopedia__term_description_container">
                    <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
                        {selected ? selected.text : "Text will show up here when you click a term on the left."}
                    </ReactMarkdown>
                </div>
            </div>
        </div>
    );
}

export default CyberSecurityEncyclopedia;