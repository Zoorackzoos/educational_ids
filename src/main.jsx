import showLogs from "./sub_web_pages/1_reuseable_components/ShowLogs.jsx";

if (showLogs)
{
    console.log("src/main.jsx");
}

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MainMenu from './sub_web_pages/2_main_menu/MainMenu.jsx'

/*
    This reminds me of kivy a little bit.
    so...
    index.html --> this, main.jsx -->
    --> createRoot(document.getElementById('root')).render( -->
    --> whatever .jsx callsa re inside it

    this is the parent render-er.
    if you can do more inside it.... then you can. ig. i just don't know enough to why or how.

    oh and you can just refresh to see your changes.
*/

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MainMenu />
  </StrictMode>,
)
