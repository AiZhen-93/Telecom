const saPartialCounties = new Set(["台北市", "新北市", "桃園市", "台中市", "台南市", "高雄市"]);
const saNotActiveCounties = new Set(["新竹縣", "新竹市", "苗栗縣", "彰化縣", "雲林縣", "嘉義縣", "嘉義市", "屏東縣"]);
const saChtPartialCounties = new Set(["新北市", "桃園市", "新竹縣", "新竹市", "苗栗縣", "台中市", "彰化縣", "雲林縣", "嘉義縣", "嘉義市", "台南市", "高雄市"]);
const saStatusLabels = { active: "已開台", partial: "部分開台", spot: "零星開台", none: "未開台", unknown: "不明" };

document.querySelectorAll("[data-sa-map]").forEach((stage) => {
    const carrier = stage.dataset.saMap;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "taiwan-region-map refarming-map");
    svg.setAttribute("viewBox", "285 285 725 1045");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", `${stage.closest("article").querySelector("h2").textContent}各縣市開台狀態`);
    const tooltip = document.createElement("div");
    tooltip.className = "refarming-map-tooltip";
    tooltip.setAttribute("role", "status");

    taiwanMapCountyPaths.forEach((county) => {
        const status = carrier === "cht" ? (county.name === "台北市" ? "active" : saChtPartialCounties.has(county.name) ? "partial" : "spot") : carrier === "twm" ? "active" :
            saPartialCounties.has(county.name) ? "partial" : saNotActiveCounties.has(county.name) ? "none" : "unknown";
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", county.path);
        path.setAttribute("class", `taiwan-county refarming-county sa-status-${status}`);
        path.setAttribute("tabindex", "0");
        path.setAttribute("aria-label", `${county.name}，${saStatusLabels[status]}`);
        const show = () => {
            tooltip.textContent = `${county.name}: ${saStatusLabels[status]}`;
            tooltip.classList.add("is-visible");
        };
        const hide = () => tooltip.classList.remove("is-visible");
        path.addEventListener("pointerenter", show);
        path.addEventListener("pointermove", (event) => {
            const rect = stage.getBoundingClientRect();
            tooltip.style.left = `${event.clientX - rect.left}px`;
            tooltip.style.top = `${event.clientY - rect.top}px`;
        });
        path.addEventListener("pointerleave", hide);
        path.addEventListener("focus", () => {
            const rect = stage.getBoundingClientRect();
            const countyRect = path.getBoundingClientRect();
            tooltip.style.left = `${countyRect.left + countyRect.width / 2 - rect.left}px`;
            tooltip.style.top = `${countyRect.top + countyRect.height / 2 - rect.top}px`;
            show();
        });
        path.addEventListener("blur", hide);
        svg.append(path);
    });
    stage.append(svg, tooltip);
    const islands = document.createElement("div");
    islands.className = "sa-map-islands";
    const islandStatus = carrier === "cht" ? "spot" : carrier === "twm" ? "active" : "unknown";
    ["金門縣", "連江縣"].forEach((name) => {
        const item = document.createElement("span");
        item.className = `sa-island-${islandStatus}`;
        item.textContent = `${name}：${saStatusLabels[islandStatus]}`;
        islands.append(item);
    });
    stage.after(islands);
});
