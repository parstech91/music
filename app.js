    const API_URL = "https://naziorg.ir/api";






    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");
    const closeBtn = document.querySelector(".close");
    const galleryGrid = document.querySelector(".gallery-grid");

    function setProgress(card, percent, spinning = false) {
        const button = card.querySelector(".gallery-download");

        button.style.setProperty(
            "--download-progress",
            `${percent * 3.6}deg`
        );

        button.classList.toggle("is-indeterminate", spinning);
    }

    function imageReady(card, image, objectUrl = "") {
        card.classList.remove("is-loading", "has-error");
        card.classList.add("is-ready");

        image.dataset.loaded = "true";
        image.hidden = false;

        card.dataset.objectUrl = objectUrl;

        const button = card.querySelector(".gallery-download");

        button.disabled = false;

        button.querySelector(".gallery-download-icon").innerHTML =
            '<i class="fa-solid fa-check"></i>';

        button.querySelector(".gallery-download-label").textContent =
            "عکس آماده است";

        setProgress(card, 100);
    }

    async function downloadGalleryImage(card) {

        if (
            card.classList.contains("is-loading") ||
            card.classList.contains("is-ready")
        ) return;

        const button = card.querySelector(".gallery-download");
        const image = card.querySelector(".gallery-preview");
        const url = card.dataset.src;

        card.classList.add("is-loading");
        card.classList.remove("has-error");

        button.disabled = true;

        button.querySelector(".gallery-download-label").textContent =
            "در حال دانلود...";

        setProgress(card, 0, true);

        try {

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Download failed");
            }

            const total = Number(response.headers.get("content-length")) || 0;
            const reader = response.body.getReader();

            const chunks = [];
            let received = 0;

            while (true) {

                const { done, value } = await reader.read();

                if (done) break;

                chunks.push(value);
                received += value.length;

                if (total > 0) {
                    setProgress(card, received / total * 100);
                } else {
                    setProgress(card, 0, true);
                }
            }

            const blob = new Blob(chunks, {
                type: response.headers.get("content-type") || "image/png"
            });

            const objectUrl = URL.createObjectURL(blob);

            image.src = objectUrl;

            image.onload = () => {
                imageReady(card, image, objectUrl);
            };

            image.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                showGalleryError(card);
            };

        } catch (error) {

            image.onload = () => {
                imageReady(card, image);
            };

            image.onerror = () => {
                showGalleryError(card);
            };

            image.src = url;
        }
    }

    function showGalleryError(card) {

        card.classList.remove("is-loading");
        card.classList.add("has-error");

        const button = card.querySelector(".gallery-download");

        button.disabled = false;

        button.querySelector(".gallery-download-icon").innerHTML =
            '<i class="fa-solid fa-rotate-right"></i>';

        button.querySelector(".gallery-download-label").textContent =
            "تلاش دوباره";

        setProgress(card, 0);
    }

    if (galleryGrid) {

        galleryGrid.querySelectorAll(".gallery-item").forEach(card => {

            const button = card.querySelector(".gallery-download");

            button.addEventListener("click", () => {
                downloadGalleryImage(card);
            });

        });

        galleryGrid.addEventListener("click", event => {

            const image = event.target.closest(
                ".gallery-preview[data-loaded='true']"
            );

            if (!image) return;

            modal.style.display = "flex";

            modalImg.src = image.src;
            modalImg.alt = image.alt;

            modalCaption.textContent = image.title || "";

        });
    }

    if (modal && closeBtn) {

        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });

        modal.addEventListener("click", event => {

            if (event.target === modal) {
                modal.style.display = "none";
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                modal.style.display = "none";
            }

        });
    }






    const joinForm =
        document.getElementById("joinForm");

    const joinContent =
        document.getElementById("joinContent");

    const existingJoin =
        document.getElementById("existingJoin");

    const existingMinecraft =
        document.getElementById("existingMinecraft");

    const existingContact =
        document.getElementById("existingContact");

    const existingMessage =
        document.getElementById("existingMessage");

    const existingDate =
        document.getElementById("existingDate");

    const existingTime =
        document.getElementById("existingTime");

    const existingStatus =
        document.getElementById("existingStatus");

    const deleteJoinButton =
        document.getElementById("deleteJoinButton");






    function getClientId() {

        let clientId =
            localStorage.getItem("szn_client_id");

        if (!clientId) {

            clientId =
                crypto.randomUUID();

            localStorage.setItem(
                "szn_client_id",
                clientId
            );

        }

        return clientId;
    }


    const clientId = getClientId();





    const minecraftInput = document.getElementById("minecraft");

    if (minecraftInput) {

        minecraftInput.addEventListener("input", function () {


            this.value = this.value.replace(
                /[^A-Za-z0-9_]/g,
                ""
            );


            if (this.value.length > 16) {
                this.value = this.value.slice(0, 16);
            }

        });

    }






    function showExistingJoin() {

        if (joinContent) {

            joinContent.style.display =
                "none";

        }

        if (existingJoin) {

            existingJoin.style.display =
                "block";

        }

    }


    function showJoinForm() {

        if (joinContent) {

            joinContent.style.display =
                "block";

        }

        if (existingJoin) {

            existingJoin.style.display =
                "none";

        }

    }






    async function checkExistingJoin() {

        if (!joinForm) return;

        try {

            const res = await fetch(
                API_URL +
                "/joins/check?client_id=" +
                encodeURIComponent(clientId)
            );


            if (!res.ok) {

                throw new Error(
                    "Failed to check join request"
                );

            }


            const data =
                await res.json();






            if (
                data.exists &&
                data.join
            ) {

                const join =
                    data.join;




                if (existingMinecraft) {

                    existingMinecraft.textContent =
                        join.minecraft || "-";

                }


                if (existingContact) {

                    existingContact.textContent =
                        join.contact || "-";

                }


                if (existingMessage) {

                    existingMessage.textContent =
                        join.message ||
                        "بدون توضیحات";

                }






                if (join.created_at) {

                    const date =
                        new Date(
                            join.created_at
                        );


                    if (existingDate) {

                        existingDate.textContent =
                            date.toLocaleDateString(
                                "fa-IR",
                                {
                                    timeZone: "Asia/Tehran"
                                }
                            );

                    }


                    if (existingTime) {

                        existingTime.textContent =
                            date.toLocaleTimeString(
                                "fa-IR",
                                {
                                    timeZone: "Asia/Tehran",
                                    hour: "2-digit",
                                    minute: "2-digit"
                                }
                            );

                    }

                }





                if (existingStatus) {

                    existingStatus.textContent =
                        join.status ||
                        "در حال بررسی ⏳";

                }






                showExistingJoin();

            }





            else {

                showJoinForm();

            }

        }

        catch (err) {

            console.error(
                "Join check error:",
                err
            );

            

            showJoinForm();

        }

    }






    if (joinForm) {

        joinForm.addEventListener(
            "submit",
            async function (e) {

                e.preventDefault();


                const minecraftInput =
                    document.getElementById(
                        "minecraft"
                    );

                const contactInput =
                    document.getElementById(
                        "contact"
                    );

                const messageInput =
                    document.getElementById(
                        "message"
                    );


                const minecraft =
                    minecraftInput ?
                    minecraftInput.value.trim() :
                    "";

                if (!/^[A-Za-z0-9_]+$/.test(minecraft)) {

                    alert(
                        "❌ نام کاربری Minecraft فقط می‌تواند شامل حروف انگلیسی، اعداد و _ باشد."
                    );

                    return;
                }

                const contact =
                    document
                        .getElementById("contact")
                        .value
                        .trim();

                const contactType =
                    document
                        .getElementById("contactType")
                        .value;

                if (contactType === "phone" && !/^09\d{9}$/.test(contact)) {
                    alert("❌ شماره تلفن باید 11 رقم باشد و با 09 شروع شود.");
                    return;
                }

                const message =
                    messageInput ?
                    messageInput.value.trim() :
                    "";


                const submitButton =
                    document.getElementById(
                        "joinSubmitButton"
                    );






                if (
                    !minecraft ||
                    !contact
                ) {

                    alert(
                        "⚠️ لطفاً اطلاعات ضروری را کامل کنید."
                    );

                    return;

                }






                if (submitButton) {

                    submitButton.disabled =
                        true;

                    submitButton.textContent =
                        "در حال ارسال...";

                }


                try {

                    const res =
                        await fetch(
                            API_URL + "/joins",
                            {

                                method: "POST",

                                headers: {

                                    "Content-Type":
                                        "application/json"

                                },

                                body: JSON.stringify({

                                    client_id:
                                        clientId,

                                    minecraft:
                                        minecraft,

                                    contact:
                                        contact,

                                    contact_type: contactType,

                                    message:
                                        message

                                })

                            }
                        );


                    const data =
                        await res.json();






                    if (
                        res.status === 409
                    ) {

                        alert(
                            "⚠️ شما قبلاً یک درخواست ثبت نام ارسال کرده‌اید."
                        );


                        await checkExistingJoin();

                        return;

                    }






                    if (!res.ok) {

                        throw new Error(
                            data.error ||
                            "Join request failed"
                        );

                    }






                    alert(
                        "درخواست شما با موفقیت ثبت شد ✅"
                    );




                    joinForm.reset();




                    await checkExistingJoin();

                }

                catch (err) {

                    console.error(
                        "Join submit error:",
                        err
                    );


                    alert(
                        "❌ خطا در ثبت درخواست"
                    );

                }

                finally {

                    if (submitButton) {

                        submitButton.disabled =
                            false;

                        submitButton.textContent =
                            "درخواست ثبت نام";

                    }

                }

            }
        );

    }






    if (deleteJoinButton) {

        deleteJoinButton.addEventListener(
            "click",
            async function () {

                const confirmDelete =
                    confirm(
                        "⚠️ آیا مطمئن هستید که می‌خواهید درخواست ثبت نام خود را حذف کنید؟"
                    );


                if (!confirmDelete) {

                    return;

                }






                deleteJoinButton.disabled =
                    true;


                deleteJoinButton.innerHTML =
                    '<i class="fa-solid fa-spinner fa-spin"></i> در حال حذف...';


                try {

                    const res =
                        await fetch(
                            API_URL + "/joins",
                            {

                                method: "DELETE",

                                headers: {

                                    "Content-Type":
                                        "application/json"

                                },

                                body: JSON.stringify({

                                    client_id:
                                        clientId

                                })

                            }
                        );


                    const data =
                        await res.json();






                    if (!res.ok) {

                        throw new Error(
                            data.error ||
                            "Delete failed"
                        );

                    }






                    alert(
                        "درخواست شما با موفقیت حذف شد ✅"
                    );






                    showJoinForm();




                    if (joinForm) {

                        joinForm.reset();

                    }




                    if (existingMinecraft) {

                        existingMinecraft.textContent =
                            "-";

                    }

                    if (existingContact) {

                        existingContact.textContent =
                            "-";

                    }

                    if (existingMessage) {

                        existingMessage.textContent =
                            "-";

                    }

                    if (existingDate) {

                        existingDate.textContent =
                            "-";

                    }

                    if (existingTime) {

                        existingTime.textContent =
                            "-";

                    }

                    if (existingStatus) {

                        existingStatus.textContent =
                            "در حال بررسی ⏳";

                    }

                }

                catch (err) {

                    console.error(
                        "Join delete error:",
                        err
                    );


                    alert(
                        "❌ خطا در حذف درخواست"
                    );

                }

                finally {

                    deleteJoinButton.disabled =
                        false;


                    deleteJoinButton.innerHTML =
                        '<i class="fa-solid fa-trash"></i> حذف درخواست';

                }

            }
        );

    }






    document.addEventListener(
        "DOMContentLoaded",
        function () {

            checkExistingJoin();

        }
    );




    checkExistingJoin();






    async function loadWebsiteNews() {

        const box = document.getElementById("newsGrid");

        if (!box) return;

        try {

            const res = await fetch(API_URL + "/news");

            if (!res.ok) {
                throw new Error("Failed to load news");
            }

            const news = await res.json();





            const latestNews = news
                .sort((a, b) =>
                    new Date(b.created_at) -
                    new Date(a.created_at)
                )
                .slice(0, 3);

            box.innerHTML = "";

            latestNews.forEach(n => {

                box.innerHTML += `

                <a href="https://rubika.ir/sazmannazi" target="_blank" class="news-card-link">

                    <article class="news-card">

                        <div class="news-content">

                            <span class="news-tag">
                                News
                            </span>

                            <div class="news-date">
                                ${new Date(n.created_at).toLocaleDateString()}
                            </div>

                            <h3>
                                ${n.title}
                            </h3>

                            <p>
                                ${
                                    n.description &&
                                    n.description.length > 200
                                        ? n.description.substring(0, 200) + "..."
                                        : (n.description || "")
                                }
                            </p>

                            <span class="news-btn">
                                See News →
                            </span>

                        </div>

                    </article>

                </a>

                `;

            });





            if (latestNews.length === 0) {

                box.innerHTML = `
                    <p style="text-align:center;">
                        خبری منتشر نشده است.
                    </p>
                `;

            }

        } catch (err) {

            console.error(
                "News loading error:",
                err
            );

            box.innerHTML = `
                <p style="text-align:center;">
                    ❌ خطا در دریافت اخبار
                </p>
            `;

        }

    }

    loadWebsiteNews();
    const menuBtn = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    menuBtn.onclick = () => {
        navLinks.classList.toggle("active");
    };


    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            if (window.innerWidth <= 768) {

                setTimeout(() => {
                    navLinks.classList.remove("active");
                }, 150);

            }

        });

    });




    const musicToggle = document.getElementById("musicToggle");
    const musicPanel = document.getElementById("musicPanel");
    const closeMusic = document.getElementById("closeMusic");
    const musicButton = document.getElementById("musicToggle");






    if (musicToggle && musicPanel) {

        musicToggle.onclick = () => {

            musicPanel.classList.add("active");
            musicToggle.classList.add("hide");

            document.body.classList.add("music-panel-open");

        };

    }

    if (closeMusic && musicPanel && musicToggle) {

        closeMusic.onclick = () => {

            musicPanel.classList.remove("active");
            musicToggle.classList.remove("hide");

            document.body.classList.remove("music-panel-open");

        };

    }






    const playlistData = [
        {
            title: "Sokhari1941",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/sokhari_7347y.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Sokhari1941.mp3"
        },
        {
            title: "Hoshdar Sokot",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/hoshdar_rpsgh.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Hoshdar%20Sokot.mp3"
        },
        {
            title: "Silence Before The Storm",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/sbts_ttnt.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Silence%20Before%20The%20Storm.mp3"
        },
        {
            title: "Sepide Ahanin",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/sepide-ahanin_at8.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Sepide%20Ahanin.mp3"
        },
        {
            title: "Eternal Shadow",
            artist: "SZN INTERNATIONAL & AmoHitler021",
            cover: "https://s6.uupload.ir/files/eternal_shadow_ozqa.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Eternal%20Shadow.mp3",
            video: "https://aparat.com/v/eeu4y2a"
        },
        {
            title: "Art of War 1",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/art-of-war_pfm9.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Art%20of%20War%201.mp3"
        },
        {
            title: "Art of War 2",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/art-of-war_pfm9.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Art%20of%20War%202.mp3"
        },
        {
            title: "Children of Ash 1",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/children-of-ash_fwf.png",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Children%20of%20Ash%201.mp3"
        },
        {
            title: "Children of Ash 2",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/children-of-ash_fwf.png",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Children%20of%20Ash%202.mp3"
        },
        {
            title: "Shadow of Honor 1",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/shadow-of-honor_0ixp.png",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Shadow%20of%20honor%201.mp3"
        },
        {
            title: "Shadow of Honor 2",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/shadow-of-honor_0ixp.png",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Shadow%20of%20honor%202.mp3"
        },
        {
            title: "SZN Forever",
            artist: "Pars_Tech",
            cover: "https://s6.uupload.ir/files/szn-forever_fq66.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/SZN%20Forever.mp3",
            video: "https://www.aparat.com/v/zbq600k?refererRef=search"
        },
        {
            title: "Tag Daran 1",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/taj-daran_9mtq.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Tag%20daran%201.mp3"
        },
        {
            title: "Tag Daran 2",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/taj-daran_9mtq.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Tag%20daran%202.mp3"
        },
        {
            title: "Tag Daran 3",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/taj-daran_9mtq.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Tag%20daran%203.mp3"
        },
        {
            title: "Tag Daran 4",
            artist: "AmoHitler021",
            cover: "https://s6.uupload.ir/files/taj-daran_9mtq.jpg",
            audio: "https://raw.githubusercontent.com/parstech91/music/main/Tag%20daran%204.mp3"
        }
    ];






    const playlistElement =
        document.getElementById("playlist");

    const audio =
        new Audio();

    let currentSong = 0;

    const cover =
        document.getElementById("playerCover");

    const title =
        document.getElementById("playerTitle");

    const artist =
        document.getElementById("playerArtist");

    const playBtn =
        document.getElementById("play");

    const progress =
        document.getElementById("progress");

    const currentTimeText =
        document.getElementById("currentTime");

    const durationText =
        document.getElementById("duration");

    const nextButton =
        document.getElementById("next");

    const prevButton =
        document.getElementById("prev");

    const volume =
        document.getElementById("volume");

    const shuffleBtn =
        document.getElementById("shuffle");

    const repeatBtn =
        document.getElementById("repeat");






    if (playlistElement) {

        playlistElement.innerHTML = "";

        playlistData.forEach((song) => {

            playlistElement.innerHTML += `

                <div class="song">

                    <img
                        src="${song.cover}"
                        alt="${song.title}"
                    >

                    <div class="song-info">

                        <h4>
                            ${song.title}
                        </h4>

                        <p>
                            ${song.artist}
                        </p>

                    </div>

                    <div class="song-actions">

                        ${song.video ? `
                            <a
                                class="song-video"
                                href="${song.video}"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Watch ${song.title} Music Video"
                                onclick="event.stopPropagation();"
                            >
                                <i class="fa-solid fa-video"></i>
                            </a>
                        ` : ""}

                        <a
                            class="song-download"
                            href="${song.audio}"
                            download="${song.title}.mp3"
                            title="Download ${song.title}"
                            onclick="event.stopPropagation();"
                        >
                            <i class="fa-solid fa-download"></i>
                        </a>

                    </div>

                </div>

            `;

        });

    }






    function loadSong(index) {



        if (!cover || !title || !artist) {
            return;
        }

        const song =
            playlistData[index];

        if (!song) {
            return;
        }

        currentSong = index;

        audio.src =
            song.audio;

        cover.src =
            song.cover;

        title.textContent =
            song.title;

        artist.textContent =
            song.artist;




        document
            .querySelectorAll(".song")
            .forEach((item, i) => {

                item.classList.toggle(
                    "active",
                    i === index
                );

            });

    }






    if (
        cover &&
        title &&
        artist
    ) {

        loadSong(0);

    }






    if (playlistElement) {

        document
            .querySelectorAll(".song")
            .forEach((item, index) => {

                item.onclick = () => {

                    loadSong(index);

                    audio.play();

                    if (musicButton) {

                        musicButton.classList.add(
                            "playing"
                        );

                    }

                    if (cover) {

                        cover.classList.add(
                            "playing"
                        );

                    }

                    if (playBtn) {

                        playBtn.innerHTML =
                            '<i class="fa-solid fa-pause"></i>';

                    }

                };

            });

    }






    if (playBtn) {

        playBtn.onclick = () => {

            if (audio.paused) {

                audio.play();

                if (musicButton) {

                    musicButton.classList.add(
                        "playing"
                    );

                }

                if (cover) {

                    cover.classList.add(
                        "playing"
                    );

                }

                playBtn.innerHTML =
                    '<i class="fa-solid fa-pause"></i>';

            }

            else {

                audio.pause();

                if (musicButton) {

                    musicButton.classList.remove(
                        "playing"
                    );

                }

                if (cover) {

                    cover.classList.remove(
                        "playing"
                    );

                }

                playBtn.innerHTML =
                    '<i class="fa-solid fa-play"></i>';

            }

        };

    }






    function format(time) {

        if (
            !Number.isFinite(time) ||
            time < 0
        ) {

            return "0:00";

        }

        const min =
            Math.floor(time / 60);

        const sec =
            Math.floor(time % 60);

        return min + ":" +
            (sec < 10 ? "0" : "") +
            sec;

    }






    audio.addEventListener(
        "loadedmetadata",
        () => {

            if (progress) {

                progress.max =
                    Math.floor(audio.duration);

            }

            if (durationText) {

                durationText.textContent =
                    format(audio.duration);

            }

        }
    );






    audio.addEventListener(
        "timeupdate",
        () => {

            if (progress) {

                progress.value =
                    Math.floor(audio.currentTime);

            }

            if (currentTimeText) {

                currentTimeText.textContent =
                    format(audio.currentTime);

            }

        }
    );






    if (progress) {

        progress.oninput = () => {

            audio.currentTime =
                progress.value;

        };

    }






    if (nextButton) {

        nextButton.onclick = () => {

            currentSong++;

            if (
                currentSong >=
                playlistData.length
            ) {

                currentSong = 0;

            }

            loadSong(currentSong);

            audio.play();

        };

    }






    if (prevButton) {

        prevButton.onclick = () => {

            currentSong--;

            if (currentSong < 0) {

                currentSong =
                    playlistData.length - 1;

            }

            loadSong(currentSong);

            audio.play();

        };

    }






    if (volume) {

        volume.oninput = () => {

            audio.volume =
                volume.value;

        };

    }






    let shuffle = false;

    if (shuffleBtn) {

        shuffleBtn.onclick = () => {

            shuffle = !shuffle;

            shuffleBtn.classList.toggle(
                "active",
                shuffle
            );

        };

    }






    let repeat = false;

    if (repeatBtn) {

        repeatBtn.onclick = () => {

            repeat = !repeat;

            repeatBtn.classList.toggle(
                "active",
                repeat
            );

        };

    }






    audio.onended = () => {


        if (!cover) {
            return;
        }




        if (repeat) {

            audio.currentTime = 0;

            audio.play();

            return;

        }




        if (shuffle) {

            let random;

            do {

                random =
                    Math.floor(
                        Math.random() *
                        playlistData.length
                    );

            }
            while (
                random === currentSong &&
                playlistData.length > 1
            );


            loadSong(random);

            audio.play();

            return;

        }




        if (nextButton) {

            nextButton.click();

        }

    };
    const lang = "fa";

    if (lang === "en") {
        document.documentElement.dir = "ltr";
        document.documentElement.lang = "en";
    } else {
        document.documentElement.dir = "rtl";
        document.documentElement.lang = "fa";
    }






    const memberModal =
        document.getElementById("memberModal");

    const memberImage =
        document.getElementById("memberImage");

    const memberName =
        document.getElementById("memberName");

    const memberRole =
        document.getElementById("memberRole");

    const memberDescription =
        document.getElementById("memberDescription");

    const memberClose =
        document.querySelector(".member-close");


    document
        .querySelectorAll(".member-card")
        .forEach(card => {

            card.addEventListener("click", () => {

                if (!memberModal) return;

                if (memberImage) {
                    memberImage.src =
                        card.dataset.image || "";
                }

                if (memberName) {
                    memberName.textContent =
                        card.dataset.name || "";
                }

                if (memberRole) {
                    memberRole.textContent =
                        card.dataset.role || "";
                }

                if (memberDescription) {
                    const description = card.dataset.description || "";

                    const parts = description.split(/(old[\s_]+italy)/gi);

                    memberDescription.replaceChildren();

                    parts.forEach(part => {
                        if (/^old[\s_]+italy$/i.test(part)) {
                            const span = document.createElement("span");

                            span.className = "old-italy-text";
                            span.textContent = part.replace("_", " ");

                            memberDescription.append(span);
                        } else {
                            memberDescription.append(
                                document.createTextNode(part)
                            );
                        }
                    });
                    
                }

                document.body.classList.add("modal-open");

                memberModal.style.display = "flex";

                document.body.style.overflow = "hidden";

            });

        });



    if (memberClose && memberModal) {

        memberClose.addEventListener("click", () => {

            memberModal.style.display = "none";

            document.body.classList.remove("modal-open");

            document.body.style.overflow = "";

        });

    }



    if (memberModal) {

        memberModal.addEventListener("click", (e) => {

            if (e.target === memberModal) {

                memberModal.style.display = "none";

                document.body.classList.remove("modal-open");

                document.body.style.overflow = "";

            }

        });

    }



    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape" && memberModal) {

            memberModal.style.display = "none";

            document.body.classList.remove("modal-open");

            document.body.style.overflow = "";

        }

    });






    const membersGrid =
        document.getElementById("membersGrid");

    const membersToggle =
        document.getElementById("membersToggle");

    const membersToggleText =
        document.getElementById("membersToggleText");

    const membersToggleIcon =
        document.getElementById("membersToggleIcon");


    if (membersGrid && membersToggle) {

        membersToggle.addEventListener("click", () => {

            const isOpen =
                membersGrid.classList.toggle("show-all");

            if (membersToggleText) {

                membersToggleText.textContent =
                    isOpen
                        ? "نمایش کمتر"
                        : "نمایش بیشتر";

            }



            membersToggle.classList.toggle(
                "active",
                isOpen
            );



            if (membersToggleIcon) {

                membersToggleIcon.classList.toggle(
                    "fa-chevron-up",
                    isOpen
                );

                membersToggleIcon.classList.toggle(
                    "fa-chevron-down",
                    !isOpen
                );

            }

        });

    }






    const contactType =
        document.getElementById("contactType");

    const contactInput =
        document.getElementById("contact");


    if (contactType && contactInput) {

    contactInput.disabled = true;


        contactType.addEventListener("change", function () {

            const type = this.value;






            if (type === "rubika") {

                contactInput.disabled = false;

                contactInput.type = "text";

                contactInput.placeholder =
                    "@example :مثال";

                contactInput.inputMode =
                    "text";

                contactInput.value = "";


                contactInput.oninput = function () {

                    this.value =
                        this.value.replace(
                            /[^a-zA-Z0-9_@]/g,
                            ""
                        );

                };


                contactInput.focus();

            }






            else if (type === "phone") {

                contactInput.disabled = false;

                contactInput.type = "tel";

                contactInput.placeholder =
                    "09123456789 :مثال";

                contactInput.inputMode =
                    "numeric";

                contactInput.value = "";


                contactInput.oninput = function () {


                    this.value =
                        this.value.replace(
                            /[^0-9]/g,
                            ""
                        );



                    if (this.value.length > 11) {

                        this.value =
                            this.value.slice(0, 11);

                    }

                };


                contactInput.focus();

            }






            else {

                contactInput.disabled = false;

                contactInput.type = "text";

                contactInput.placeholder =
                    "راه ارتباطی را وارد کنید";

                contactInput.inputMode =
                    "text";

                contactInput.value = "";

                contactInput.oninput = null;

            }

        });

    }

    const messengerGuideModal = document.getElementById("messengerGuideModal");
    const messengerGuideTitle = document.getElementById("messengerGuideTitle");
    const messengerGuideIcon = document.getElementById("messengerGuideIcon");
    const messengerGuideSteps = document.getElementById("messengerGuideSteps");
    const messengerGuideClose = document.querySelector(".messenger-guide-close");

    const messengerGuides = {
        windows: {
            title: "راهنمای نصب ویندوز",
            icon: "fa-brands fa-windows",
            steps: [
                "اول برنامه را از منبع معتبر سازمان نازی کبیر دریافت کنید.",
                "سپس بعد دانلود فایل را به دسکتاپ انتقال داده و باز کنید.",
                "یک پنجره آبی باز می‌شود، پایین آن دکمه Dont Run مشاهده می‌شود، روی آن نزنید.",
                "بالای صفحه روی More Options بزنید و Run Anyway را بزنید.",
                "برنامه دانلود می‌شود، حالا وقتی فایل را باز کنید وارد پیام‌رسان می‌شوید."
            ]
        },

        android: {
            title: "راهنمای نصب اندروید",
            icon: "fa-brands fa-android",
            steps: [
                "اول برنامه را از منبع معتبر سازمان نازی کبیر دریافت کنید.",
                "بعد از دانلود، فایل را باز کنید.",
                "سپس یک پیام ظاهر می‌شود: برنامه دانلود شود؟ روی دکمه به هر حال نصب شود بزنید. بعد نصب می‌شود.",
                "باز هم حین نصب ممکن است گوگل پلی بگوید برنامه امن نیست. روی اسکن شود بزنید تا اسکن کند و خیال شما راحت شود.",
                "سپس وارد شوید و وارد اکانت خود شوید."
            ]
        }
    };

    function openMessengerGuide(type) {
        const guide = messengerGuides[type];

        if (!guide || !messengerGuideModal) return;

        messengerGuideSteps.replaceChildren();

        guide.steps.forEach((step) => {
            const li = document.createElement("li");
            li.textContent = step;
            messengerGuideSteps.appendChild(li);
        });

        messengerGuideModal.classList.add("active");
        messengerGuideModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeMessengerGuide() {
        if (!messengerGuideModal) return;

        messengerGuideModal.classList.remove("active");
        messengerGuideModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".messenger-guide-trigger").forEach(button => {
        button.addEventListener("click", () => {
            openMessengerGuide(button.dataset.guide);
        });
    });

    if (messengerGuideClose) {
        messengerGuideClose.addEventListener("click", closeMessengerGuide);
    }

    if (messengerGuideModal) {
        messengerGuideModal.addEventListener("click", event => {
            if (event.target === messengerGuideModal) {
                closeMessengerGuide();
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && messengerGuideModal?.classList.contains("active")) {
            closeMessengerGuide();
        }
    });
    const messengerLogo = document.getElementById("messengerLogo");

    if (messengerLogo) {
        messengerLogo.addEventListener("click", () => {
            const image = messengerLogo.querySelector("img");

            if (!image) return;

            image.getAnimations().forEach(animation => animation.cancel());

            image.animate(
                [
                    { transform: "rotate(0deg)" },
                    { transform: "rotate(360deg)" }
                ],
                {
                    duration: 650,
                    easing: "ease-in-out",
                    fill: "none"
                }
            );
        });
    }