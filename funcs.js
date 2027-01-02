import { PAGES } from "./const.js";

export function switchPage(to)
{
    for (const i of PAGES)
    {
        const dom = document.getElementById(`page-${i}`);
        dom.hidden = !(i === to);
    }
    
    console.log("khzihiehoehosjwd/");
}