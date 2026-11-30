import { months, notionUrl } from "./config.js";

const yearWheel = document.getElementById("year-wheel");
yearWheel.href = notionUrl(months[new Date().getMonth()].pageId);
