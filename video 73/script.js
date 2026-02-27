function createcard(title, cname, views, monthsOld, duration, thumbnail) {
    let viewstr
    if (views < 1000) {
        viewstr = views;
    }
    else if (views > 1000000) {
        viewstr = views / 1000000 + "M";
    }
    else{
        viewstr=views/1000+"K";
    }
    let html = ` <div class="container">
        <div class="imgg"><img
                src="${thumbnail}"
                alt="">
            <div class="timeduration">
                ${duration}
            </div>
        </div>
        <div class="content">
            <div class="title">
                <h1>${title}</h1>
            </div>
            <div class="base">
                <div class="cname">${cname}</div>
                <div class="views">${viewstr}</div>
                <div class="time">${monthsOld}</div>
            </div>
        </div>
    </div>`
    document.querySelector(".card").innerHTML = document.querySelector(".card").innerHTML + html 
}
createcard("my first video", "heettalks", 500000, 7, "07:00", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLB6VzxANxt3dHm91HW9lLfDlxvmuA")
