
const searchInput = document.getElementById("search");
const videos = document.querySelectorAll(".video");

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();

    videos.forEach(function (video) {
        const title = video.querySelector("h3").textContent.toLowerCase();

        if (title.includes(searchValue)) {
            video.style.display = "block";
        } else {
            video.style.display = "none";
        }
    });
});

function filterVideos(category) {
    const videos = document.querySelectorAll(".video");

    videos.forEach(function(video) {
        const videoCategory = video.dataset.category;

        if (category === "all" || videoCategory === category) {
            video.style.display = "block";
        } else {
            video.style.display = "none";
        }
    });
}

