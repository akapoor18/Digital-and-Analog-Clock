setInterval(() => {
    let d = new Date();

    let htime = d.getHours();
    let mtime = d.getMinutes();
    let stime = d.getSeconds();

    // ----- ANALOG -----
    let hrotation = 30 * htime + mtime / 2;
    let mrotation = 6 * mtime;
    let srotation = 6 * stime;

    hour.style.transform = `rotate(${hrotation}deg)`;
    minute.style.transform = `rotate(${mrotation}deg)`;
    second.style.transform = `rotate(${srotation}deg)`;

    // ----- DIGITAL (12-hour) -----
    let session = htime >= 12 ? "PM" : "AM";

    let hour12 = htime % 12;
    hour12 = hour12 === 0 ? 12 : hour12;

    let hh = hour12 < 10 ? "0" + hour12 : hour12;
    let mm = mtime < 10 ? "0" + mtime : mtime;
    let ss = stime < 10 ? "0" + stime : stime;

    document.getElementById("digitalClock").innerHTML =
        `${hh}:${mm}:${ss} ${session}`;

}, 1000);
