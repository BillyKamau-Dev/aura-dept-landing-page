const announcements = document.querySelectorAll(".announcement");

let currentAnnouncement = 0;

function showNextAnnouncement() {
    announcements[currentAnnouncement].classList.remove("active");

    currentAnnouncement =
        (currentAnnouncement + 1) % announcements.length;

    announcements[currentAnnouncement].classList.add("active");
}

setInterval(showNextAnnouncement, 4000);