import data from './data.json' with { type: 'json' };
import nouns from './nouns.json' with { type: 'json' };

// Constants
import { FLAGS, FAULT, faultAnnouncementText, faultHelpEn } from './const.js';
import { switchPage } from './funcs.js';

// DOM
const LINES = document.getElementById("lines");
const ANN = document.getElementById("ann");
const NOUNS_UL = document.getElementById("nouns_ul");
const SWITCH_DISPLAY_NOUNS_UL = document.getElementById("switch_display_nouns_ul");
const NOUNS_FOLD_HINT = document.getElementById("nouns_fold_hint");
const COST_TABLE = document.getElementById("cost_table");
const POINT_TABLE = document.getElementById("point_table");

export function main()
{

// Lets
let displayNun = true;

// Line fault
const lineFault = (() =>
{
    // Get the current time
    const now = new Date();
    const nowTime = now.getTime()
    
    // Check whether it is within the fault interval
    // let inFault = false;
    for (const i of FAULT)
    {
        const start = new Date(i[0]);
        const end = new Date(i[1] === null ? nowTime + 1_000_000 : i[1]);
        if (
            (start.getTime() <= nowTime) &&
            (end.getTime() >= nowTime)
        )
        {
            // inFault = true;
            return true;
            // break;
        }
    }
    // return inFault;
    return false;
})();

// April Fools' Day
const fool = (
    /*db.seeFoolJoke 
    ? */
    new Date().getMonth() === 3 && new Date().getDate() === 1 
    /*: 
    false*/
);

// Render
window.addEventListener('load', () =>
{
    // Free line fault
    if (lineFault)
    {
        const p = document.createElement("p");
        p.textContent = faultAnnouncementText;
        p.addEventListener("click", () => {alert(faultHelpEn.replace(/\n\n/g, "\n"));})
        ANN.appendChild(p);
    }
    
    // Traverse every country
    for (const i of Object.keys(data))
    {
        // List
        const div = document.createElement("div");
        div.className = "total";
        div.innerHTML = `<p>${i}</p>`;
        
        // Subs
        const div2 = document.createElement("div");
        div2.id = i;
        div2.className = "overflow";
        div2.hidden = true;
        
        // Traverse every node in the country
        for (const j of data[i])
        {
            const sdiv = document.createElement("div");
            sdiv.className = "sub";
            
            // Infos
            const id = j.id;
            const abandoned = fool ? true : j.abandoned;  // First April Fools' Day prank: All nodes will be completely broken on April Fools' Day.
            const flag = FLAGS[i.replace(/ /g, "_")];
            
            if (abandoned)
            {
                sdiv.innerHTML = "<p>" + // Start
                    `${flag===undefined ? "❓" : flag} ` + // Flag
                    `${i}-${id} ` + // Name
                    `&#10;` + // Br
                    `<span class="red-info">This node has been deactivated</span>` + // Info
                    `</p>`; // End
            } else
            {
                const accept = j.accept;
                const vip = (accept === 1)?"":((accept === 2)?"*VIP":"*SVIP")
                const vip_style = (accept === 1)?"":((accept === 2)?"vip":"svip")
                
                const ipv6 = j.ipv6 ? `<span class="ipv6">IPv6</span>` : "";
                
                const line = j.type.join("/");
                
                const condition = j.cond;
                const cond_text = () =>
                {
                    switch (condition)
                    {
                        case 1: return "Always bad"; break;
                        case 2: return "Often bad"; break;
                        case 3: return "Sometimes bad"; break;
                        case 4: return "Rarely bad"; break;
                        case 5: return "Always good";
                    }
                };
                const cond_style = `cond${condition}`;
                
                const place = j.to;
                const placeCmt = j.comment;
                const spanAppend = (
                    (placeCmt === undefined) ?
                    "" :
                    ` onclick="alert('${placeCmt}')"`
                );
                
                if ((accept === 1) && lineFault)
                {
                    sdiv.innerHTML = "<p>" + // Start
                        `${flag===undefined ? "❓" : flag} ` + // Flag
                        `<span style="text-decoration: line-through;">${i}-${id}</span> ` + // Name
                        `&#10;` + // Br
                        `<span class="red-info">Free line failure, temporarily unavailable.</span>` + // Info
                        `</p>`; // End  
                } else
                {
                    sdiv.innerHTML =
                        "<p>" + // Start
                            `${flag===undefined ? "❓" : flag} ` + // Flag
                            `${i}-${id} ` + // Name
                            `<span class="${vip_style}">${vip}</span>   ` + // Vip
                            `${ipv6} ` + // IPV?
                            `<span class="${cond_style}">${cond_text()}</span>` + // Cond
                            `&#10;` + // Br
                            // Info
                            (
                            `<span class="info">` +
                            (
                                `<span${spanAppend}>` +
                                `${(place===null)?"<span class=\"red-info\">Locate</span>":place}` +
                                `</span>`
                            ) +
                            "/" +
                            `${line.replace(/&/g, "&amp;")}` +
                            `</span>`
                            ) +
                        `</p>`; // End  
                }
            }
            
            div2.appendChild(sdiv);
        }
        
        // Bind
        div.addEventListener("click", () =>
        {
            div2.hidden = !div2.hidden;
        });
        
        // Append
        LINES.appendChild(div);
        LINES.appendChild(div2);
    }
    
    // Explanation of dynamically adding line
    let appendText = [];
    for (const key of Object.keys(nouns))
    {
        const val = nouns[key];
        appendText.push(
            "<li>" +
            `${key}: ${val}` +
            "</li>"
        );
    }
    NOUNS_UL.innerHTML = appendText.join("\n");
    
    // The second April Fools' Day prank. All prices have skyrocketed:
    if (fool)
    {
        COST_TABLE.querySelectorAll('td').forEach(td =>
        {
             let price = td.textContent;
             price = parseFloat(price);
             price *= 1000;
             price = price.toFixed(2);
             td.textContent = price;
        });
        POINT_TABLE.querySelectorAll('td').forEach(td =>
        {
             let price = td.textContent;
             price = parseInt(price, 10);
             price *= 100;
             td.textContent = price;
        });
    }
    
    // Only the homepage is displayed on first load.
    switchPage("home");
});

// Onclick
SWITCH_DISPLAY_NOUNS_UL.addEventListener("click", () =>
{
    displayNun = !displayNun;
    NOUNS_UL.hidden = !displayNun;
    NOUNS_FOLD_HINT.textContent = displayNun ? "" : " (folded)";
    SWITCH_DISPLAY_NOUNS_UL.textContent = displayNun ? "Hide list" : "Display list";
});

}