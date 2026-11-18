import showLogs from "./sub_web_pages/1_reuseable_components/ShowLogs.jsx";

if (showLogs === true)
{
    console.log("src/App.jsx");
}


import { useState } from 'react';

import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import MainMenu from './sub_web_pages/2_main_menu/MainMenu';
import HelpAbout from './sub_web_pages/3_help_and_about/HelpAbout';

function App()
{
    const [darkMode, setDarkMode] = useState(true);

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        <MainMenu
                            darkMode={darkMode}
                            setDarkMode={setDarkMode}
                        />
                    }
                />

                <Route
                    path="/help-about"
                    element={
                        <HelpAbout
                            darkMode={darkMode}
                            setDarkMode={setDarkMode}
                        />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
