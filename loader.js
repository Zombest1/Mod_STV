(function(){

function addExportButton(){

    let section = document.querySelector(".settingsection.mt-3");

    if(!section) return;

    if(document.getElementById("export_db_btn")) return;

    let item = document.createElement("div");
    item.className = "settingitem";
    item.id = "export_db_btn";

    item.innerHTML = `
        <div class="settingitemtitle">Export Database</div>
        <div><i class="fas fa-chevron-right"></i></div>
    `;

    item.onclick = exportDatabase;

    section.after(item);
}

function exportDatabase(){

    alert("Export database");

    // ví dụ demo
    let data = JSON.stringify({
        test:"hello"
    });

    let blob = new Blob([data],{
        type:"application/json"
    });

    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "database.json";
    a.click();
}

function waitSetting(){

    if(document.querySelector(".settingitem")){
        addExportButton();
    }else{
        setTimeout(waitSetting,1000);
    }

}

waitSetting();

})();
