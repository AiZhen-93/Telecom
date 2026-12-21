const saAmbrData = [
    { key: "cht", name: "中華電信", icon: "CHT_icon.png", rows: [
        { dl: 550, ul: 220, plans: ["$599 / $799 / $999 / $1199 (加購價$199/月)"] },
        { dl: 1100, ul: 330, plans: ["$1399 / $1599"] },
        { dl: 1600, ul: 440, plans: ["$1799 / $2699"] },
    ] },
    { key: "fet", name: "遠傳電信", icon: "FET_icon.jpg", rows: [
        { dl: 500, ul: 200, plans: ["$599 / $799 / $999 / $1199 (可於特定日期免費預約場館VIP)"] },
        { dl: 1000, ul: 200, plans: ["$1399 / $1599 (可於特定日期免費預約場館VIP)"] },
        { dl: 1500, ul: 200, plans: ["$1799 / $2699 (可於特定日期免費預約場館VIP)"] },
    ] },
    { key: "twm", name: "台灣大哥大", icon: "TWM_icon.png", rows: [
        { dl: 2000, ul: 1000, plans: ["所有5G SA方案（預付卡除外）", "($599 / $799 / $999 / $1199：加購價$199/月)"] },
    ] },
];

function saAmbrRows(carrier) {
    const fragment = document.createDocumentFragment();
    const heading = document.createElement("h4");
    heading.textContent = "5G SA方案";
    fragment.append(heading);
    carrier.rows.forEach(({ dl, ul, plans }) => {
        const row = document.createElement("div");
        row.className = "ambr-row";
        const rate = document.createElement("div");
        rate.className = "ambr-rate";
        const sim = document.createElement("span");
        sim.className = "sa-ambr-sim";
        const img = document.createElement("img");
        img.src = `../pic/sim-${carrier.key}.svg`;
        img.alt = "";
        const label = document.createElement("span");
        label.textContent = "SUCI";
        sim.append(img, label);
        const values = document.createElement("span");
        values.append("DNN-AMBR");
        const strong = document.createElement("strong");
        strong.append(`DL ${dl}Mbps`, document.createElement("br"), `UL ${ul}Mbps`);
        values.append(strong);
        rate.append(sim, values);
        const plan = document.createElement("div");
        plan.className = "ambr-plan";
        plans.forEach((text) => {
            const item = document.createElement("span");
            item.textContent = text;
            plan.append(item);
        });
        row.append(rate, plan);
        fragment.append(row);
    });
    return fragment;
}

const saGrid = document.querySelector("#saAmbrGrid");
saAmbrData.forEach((carrier) => {
    const existingTable = document.querySelector(`[data-sa-ambr-calculator] .ambr-${carrier.key} .ambr-table`);
    if (existingTable) existingTable.append(saAmbrRows(carrier));
    if (!saGrid) return;
    const card = document.createElement("article");
    card.className = `ambr-card ambr-${carrier.key}`;
    const header = document.createElement("header");
    const logo = document.createElement("img");
    logo.src = `../pic/${carrier.icon}`;
    logo.alt = "";
    const title = document.createElement("h3");
    title.textContent = carrier.name;
    header.append(logo, title);
    const table = document.createElement("div");
    table.className = "ambr-table";
    const tableHead = document.createElement("div");
    tableHead.className = "ambr-table-head";
    ["AMBR級距", "適用資費方案"].forEach((text) => {
        const cell = document.createElement("span");
        cell.textContent = text;
        tableHead.append(cell);
    });
    table.append(tableHead, saAmbrRows(carrier));
    card.append(header, table);
    saGrid.append(card);
});
