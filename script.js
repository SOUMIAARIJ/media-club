
const members = [
    {
        id: 1,
        name: "بن سرحان مروى",
        position: "نائبة رئيسة النادي",
        specialty: "أدب عربي - لسانيات الخطاب",
        branch: "التنشيط والتقديم",
        image: "images/members/marwa.webp",
        skills: [],
        achievements: [
            {
                title: "أولاً: الجوائز والألقاب والتتويجات",
                items: [
                    "سفيرة الإبداع الفلسطيني، بعد التتويج بلقب أحسن خاطرة في الطبعة الأولى من المسابقة.",
                    "المرتبة الأولى في المسابقة الولائية للتنشيط التلفزيوني والإذاعي.",
                    "المرتبة الثانية دولياً في المسابقة الدولية للصوت الذهبي، في فئة التنشيط والتقديم."
                ]
            },
            {
                title: "ثانياً: التنشيط والتقديم التلفزيوني والإذاعي",
                items: [
                    "تنشيط حفلي التخرج الجماعي لطبعتين جامعيتين متتاليتين.",
                    "تنشيط وتقديم حفلات التخرج والملتقيات والمحافل الرسمية.",
                    "تقديم وتنشيط برامج وفقرات إذاعية وتلفزيونية.",
                    "تنشيط البرامج الرمضانية، من بينها النور المشرق ودقيقة قبل الإفطار.",
                    "إجراء حوارات إعلامية مع أساتذة وإطارات وضيوف في مختلف الفعاليات.",
                    "المشاركة في البرامج الإذاعية عبر أثير إذاعة ولاية البيّض."
                ]
            },
            {
                title: "ثالثاً: التنظيم والإشراف الإعلامي",
                items: [
                    "تنظيم ملتقى روافد الإعلام في طبعتين.",
                    "تنظيم المسابقة المحلية الجامعية الصحفي المتميز.",
                    "الإشراف الإعلامي على فعاليات وطنية، من بينها الطبعتان الأولى والثانية من المسابقة والبرامج المتعلقة بالذكاء الاصطناعي.",
                    "المساهمة الإعلامية في تنظيم وتغطية مهرجان التميز الجامعي.",
                    "المشاركة في تنظيم وتأطير التظاهرات والأنشطة العلمية والثقافية والشبابية."
                ]
            },
            {
                title: "رابعاً: التعليق الصوتي والإنتاج الإعلامي",
                items: [
                    "ممارسة التعليق الصوتي (Voice Over).",
                    "إعداد وتقديم التعليقات الصوتية للمحتويات الإعلامية والتعريفية.",
                    "تسجيل وتقديم الفواصل والتقارير والمضامين السمعية البصرية.",
                    "المساهمة في إنتاج محتويات إعلامية وترويجية."
                ]
            },
            {
                title: "خامساً: الكتابة والتحرير الصحفي والمساهمة الأدبية",
                items: [
                    "المساهمة في الكتابة والتحرير بمجلة أحلام ميديا، ضمن العددين السادس والسابع.",
                    "ممارسة التحرير الصحفي وصياغة الأخبار والتقارير الإعلامية.",
                    "المساهمة في التدقيق اللغوي والتنقيح والتحرير.",
                    "كتابة الخواطر والنصوص الأدبية والإبداعية."
                ]
            },
            {
                title: "سادساً: المشاركات والتكريمات والتمثيل الجامعي والولائي",
                items: [
                    "تمثيل ولاية البيّض والمركز الجامعي نور البشير في المسابقة الدولية للصوت الذهبي.",
                    "التكريم من طرف مدير المركز الجامعي بمناسبة اليوم الوطني للطالب، تقديراً للإنجاز الإعلامي.",
                    "المشاركة في فعاليات ومنتديات وتظاهرات إعلامية وثقافية على المستويين الجامعي والولائي.",
                    "المساهمة في تنشيط الحراك الإعلامي والشبابي والطلابي."
                ]
            }
        ],
        experienceAreas: "التنشيط والتقديم، الإلقاء، التعليق الصوتي، التنظيم الإعلامي، التحرير الصحفي، الكتابة، التغطية الإعلامية، وإدارة الفعاليات."
    },
    {
        id: 2,
        name: "راجع صباح",
        position: "رئيسة النادي",
        specialty: "اتصال وعلاقات عامة",
        branch: "التصوير والمونتاج",
        image: "images/members/sabah.jpg",
        skills: []
    },
    {
        id: 3,
        name: "Hassani Soumia",
        specialty: "informatique",
        branch: "التنشيط والتقديم",
        image: "images/members/soumia.jpg",
        skills: [" Programmation"]
    },
    {
        id: 4,
        name: "Meghazi Aya Nessrin",
        specialty: "STAPS",
        branch: "التنشيط",
        image: "images/members/aya.jpg",
        skills: []
    },
    {
        id: 5,
        name: "Bernou Douaa",
        specialty: "Management des Systèmes d’Information de Santé",
        branch: "التصوير والمونتاج",
        image: "images/members/douaa.jpg",
        skills: []
    },
    {
        id: 6,
        name: "MAZOUZI ALI",
        specialty: "STAPS",
        branch: "التصوير والمونتاج",
        image: "images/members/ali.jpg",
        skills: ["​التنسيق المكتبي (Microsoft Word): كتابة وتنسيق البحوث الأكاديمية، التقارير، ومذكرات التخرج","لعروض التقديمية (Microsoft PowerPoint): إعداد وتصميم عروض تقديمية منظمة وجذابة للمناقشات والمشاريع","لتصميم الجرافيكي (Canva): تصميم المنشورات الرقمية، كروت الدعوة، والملصقات بأسلوب احترافي"]
    },
    {
        id: 7,
        name: "Belhadj Mohamed Rayen",
        specialty: "Management des Systèmes d’Information de Santé",
        branch: "التصوير والمونتاج",
        image: "images/members/rayen.jpg",
        skills: []
    },
    {
        id: 8,
        name: "Safri Aymen",
        specialty: "Management des Systèmes d’Information de Santé",
        branch: "التنشيط",
        image: "images/members/aymen.jpg",
        skills: []
    },
    {
        id: 9,
        name: "Belfar Yahia",
        specialty: "Sociologie de la Communication",
        branch: "التصوير والمونتاج",
        image: "images/members/yahia.jpg",
        skills: []
    },
    {
        id: 10,
        name: "Leila Ben Zaher",
        specialty: "English ",
        branch: "الإلقاء والتنشيط",
        image: "images/members/leila.jpg",
        skills: []
    },
    {
        id: 11,
        name: "Touinekh Miyada",
        specialty: "English",
        branch: "التقديم والتنشيط",
        image: "images/members/miyada.jpg",
        skills: []
    },
   {
        id: 12,
        name: "Karima Zouati ",
        specialty: "English",
        branch: "التصوير والمونتاج",
        image: "images/members/Zouati.jpg",
        skills: []
    }, 
    {
        id: 13,
        name: "Boudia Hiba  ",
        specialty: "English",
        branch: "التقديم والتنشيط",
        image: "images/members/Hiba.jpg",
        skills: ["تلاوة القران","الإلقاء والخطابة","الانشاد"]
    } ,
    {
        id: 14,
        name: "Nouri chahd malek  ",
        specialty: "English",
        branch: "التصوير والمونتاج",
        image: "images/members/chahd.jpg",
        skills: ["Drawing  ","Playing the Guitar"]
    },
    {
        id: 15,
        name: "hanane beanserhane  ",
        specialty: "Management des Systèmes d’Information de Santé",
        branch: "التصوير والمونتاج",
        image: "images/members/hanane.jpg",
        skills: []
    } ,
    {
        id: 16,
        name: "Kechout kheireddine   ",
        specialty: "Clinical psychology ",
        branch: "التصوير والتنظيم",
        image: "images/members/Kechout.jpg",
        skills: []
    },
    {
        id: 17,
        name: "Mohamed Djedid  ",
        specialty: "STAPS ",
        branch: "التصوير والمونتاج ",
        image: "images/members/Djedid.jpg",
        skills: []
    },
    {
        id: 18,
        name: "Bouafia nour  ",
        specialty: "ENGLISH ",
        branch: "التصوير والمونتاج ",
        image: "images/members/nour.jpg",
        skills: []
    }  
];
    

const emptyMembers = Array.from({ length: 17 }, (_, index) => ({
    id: index + 11,
    empty: true
}));
    

const teamGrid = document.getElementById("team-grid");
const memberModal = document.getElementById("member-modal");
const modalClose = document.getElementById("modal-close");

const modalAvatar = document.getElementById("modal-avatar");
const modalName = document.getElementById("modal-name");
const modalPosition = document.getElementById("modal-position");
const modalSpecialty = document.getElementById("modal-specialty");
const modalBranch = document.getElementById("modal-branch");
const modalSkills = document.getElementById("modal-skills");

const modalAchievements = document.getElementById("modal-achievements");
const modalAchievementsList = document.getElementById("modal-achievements-list");
const modalExperienceAreas = document.getElementById("modal-experience-areas");

function createMemberAvatar(member, targetClass = "member-avatar") {
    const avatar = document.createElement("div");
    avatar.className = targetClass;

    if (member.image) {
        const image = document.createElement("img");
        image.src = member.image;
        image.alt = member.name;

        image.onerror = () => {
            avatar.innerHTML = "";
            avatar.textContent = member.name.charAt(0).toUpperCase();
        };

        avatar.appendChild(image);
    } else {
        avatar.textContent = member.name.charAt(0).toUpperCase();
    }

    return avatar;
}

function displayMembers() {
    if (!teamGrid) return;

    teamGrid.innerHTML = "";

    members.forEach(member => {
        const card = document.createElement("article");
        card.className = "member-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `عرض معلومات ${member.name}`);

        if (member.position) {
            const position = document.createElement("p");
            position.className = "member-position";
            position.textContent = member.position;
            card.appendChild(position);
        }

        card.appendChild(createMemberAvatar(member));

        const name = document.createElement("h3");
        name.textContent = member.name;
        card.appendChild(name);

        const branch = document.createElement("p");
        branch.className = "member-branch";
        branch.textContent = `الفرع: ${member.branch}`;
        card.appendChild(branch);

        const view = document.createElement("span");
        view.className = "view-profile";
        view.textContent = "عرض الملف الشخصي";
        card.appendChild(view);

        card.addEventListener("click", () => openMemberModal(member));
        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openMemberModal(member);
            }
        });

        teamGrid.appendChild(card);
    });

    emptyMembers.forEach(() => {
        const card = document.createElement("div");
        card.className = "member-card member-placeholder";

        const message = document.createElement("span");
        message.textContent = "كن واحداً منا";

        card.appendChild(message);
        teamGrid.appendChild(card);
    });
}

function openMemberModal(member) {
    if (!memberModal) return;

    modalAvatar.innerHTML = "";

    if (member.image) {
        const image = document.createElement("img");
        image.src = member.image;
        image.alt = member.name;

        image.onerror = () => {
            modalAvatar.innerHTML = "";
            modalAvatar.textContent = member.name.charAt(0).toUpperCase();
        };

        modalAvatar.appendChild(image);
    } else {
        modalAvatar.textContent = member.name.charAt(0).toUpperCase();
    }

    modalName.textContent = member.name;

    modalPosition.textContent = member.position || "عضو بالنادي";
    modalSpecialty.textContent = `التخصص: ${member.specialty || "غير محدد"}`;
    modalBranch.textContent = `الفرع: ${member.branch || "غير محدد"}`;

    modalSkills.innerHTML = "";

    if (member.skills && member.skills.length) {
        member.skills.forEach(skill => {
            const item = document.createElement("li");
            item.className = "skill-tag";
            item.textContent = skill;
            modalSkills.appendChild(item);
        });
    } else {
        const item = document.createElement("li");
        item.className = "empty-skills";
        item.textContent = "لم تتم إضافة المهارات بعد";
        modalSkills.appendChild(item);
    }

    modalAchievementsList.innerHTML = "";

    if (member.achievements && member.achievements.length) {
        modalAchievements.style.display = "block";

        member.achievements.forEach(section => {
            const sectionDiv = document.createElement("div");
            sectionDiv.className = "achievement-section";

            const title = document.createElement("h4");
            title.textContent = section.title;

            const list = document.createElement("ul");

            section.items.forEach(text => {
                const item = document.createElement("li");
                item.textContent = text;
                list.appendChild(item);
            });

            sectionDiv.appendChild(title);
            sectionDiv.appendChild(list);
            modalAchievementsList.appendChild(sectionDiv);
        });

        modalExperienceAreas.textContent = member.experienceAreas || "";
    } else {
        modalAchievements.style.display = "none";
        modalExperienceAreas.textContent = "";
    }

    memberModal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeMemberModal() {
    if (!memberModal) return;

    memberModal.classList.remove("show");
    document.body.style.overflow = "";
}

if (modalClose) {
    modalClose.addEventListener("click", closeMemberModal);
}

if (memberModal) {
    memberModal.addEventListener("click", event => {
        if (event.target === memberModal) closeMemberModal();
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMemberModal();
});

// القائمة الرئيسية
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("active");
        menuToggle?.classList.remove("active");
    });
});

// تأثير التمرير
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }
});

document.addEventListener("DOMContentLoaded", displayMembers);

/* =====================================
   MCC - SUPABASE JOIN FORM
===================================== */

const SUPABASE_URL = "https://vxabvfrdajpyoyyufgjo.supabase.co";

const SUPABASE_KEY = "sb_publishable_OIjBskXxjMDmyIyW0Tkyaw_yAReiiyd";

const supabaseClient = window.supabase?.createClient
    ? window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    )
    : null;

const joinForm = document.getElementById("join-form");
const joinMessage = document.getElementById("join-message");
const joinSubmit = document.getElementById("join-submit");

if (joinForm) {
    joinForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        joinMessage.textContent = "";
        joinMessage.style.color = "";

        joinSubmit.disabled = true;
        joinSubmit.textContent = "جارٍ إرسال طلبك...";

        const formData = new FormData(joinForm);

        const application = {
            first_name: formData.get("first_name").trim(),
            last_name: formData.get("last_name").trim(),
            age: Number(formData.get("age")),
            specialty: formData.get("specialty").trim(),
            study_level: formData.get("study_level").trim(),
            phone: formData.get("phone").trim(),
            email: formData.get("email").trim(),
            media_field: formData.get("media_field"),
            experience: formData.get("experience").trim(),
            motivation: formData.get("motivation").trim(),
            contribution: formData.get("contribution").trim(),
            creative_idea: formData.get("creative_idea").trim(),
            teamwork: formData.get("teamwork").trim(),
            commitment: formData.get("commitment"),
            why_choose_me: formData.get("why_choose_me").trim(),
            skills: formData.get("skills").trim()
        };

        try {
            
const { error } = await supabaseClient
    .from("join_requests")
    .insert([application]);


            if (error) {
                throw error;
            }
const { error: emailError } = await supabaseClient.functions.invoke(
    "send-application-email",
    {
        body: { application }
    }
);

if (emailError) {
    console.error("Email error:", emailError);

    joinMessage.textContent =
        "تم حفظ طلبك بنجاح، لكن تعذر إرسال إشعار البريد.";

    joinMessage.style.color = "#F2A0A0";
    joinForm.reset();
    return;
}
            joinMessage.textContent =
                "تم إرسال طلبك بنجاح! شكراً لاهتمامك بالانضمام إلى عائلتنا الإعلامية 💙";

            joinMessage.style.color = "#9BD6B0";

            joinForm.reset();

        } catch (error) {
            console.error("Supabase error:", error);

            joinMessage.textContent =
                "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى أو التأكد من الاتصال بالإنترنت.";

            joinMessage.style.color = "#F2A0A0";

        } finally {
            joinSubmit.disabled = false;
            joinSubmit.textContent = "إرسال طلب الانضمام";
        }
    });
}

/* =====================================
   MCC - GALLERY IMAGE LIGHTBOX
===================================== */

document.addEventListener("click", function (event) {

    const lightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    if (!lightbox || !lightboxImage) return;

    // إغلاق عند الضغط على زر X
    if (event.target.closest(".lightbox-close")) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        return;
    }

    // إغلاق عند الضغط على الخلفية
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        return;
    }

    // فتح الصورة عند الضغط عليها
    const image = event.target.closest(".gallery-grid img");

    if (image) {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }
});

// الإغلاق بزر Escape
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        const lightbox = document.getElementById("imageLightbox");

        if (lightbox) {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        }
    }
});

/* =====================================
   MCC - CLUB EVALUATION FORM
===================================== */

const evaluationForm = document.getElementById("evaluation-form");
const evaluationMessage = document.getElementById("evaluation-message");
const evaluationSubmit = document.getElementById("evaluation-submit");

if (evaluationForm) {

    evaluationForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        evaluationMessage.textContent = "";
        evaluationSubmit.disabled = true;
        evaluationSubmit.textContent = "جارٍ إرسال التقييم...";

        const formData = new FormData(evaluationForm);

        const evaluation = {
            name: formData.get("name").trim(),
            evaluator_role: formData.get("role"),
            rating: Number(formData.get("rating")),
            opinion: formData.get("opinion").trim(),
            activities: formData.get("activities").trim(),
            strengths: formData.get("strengths").trim(),
            improvements: formData.get("improvements").trim(),
            future_activities: formData.get("future_activities").trim(),
            message: formData.get("message").trim()
        };

        try {

            const { error } = await supabaseClient
    .from("mcc_evaluations")
    .insert([evaluation]);

if (error) throw error;

// Send evaluation email
const { error: emailError } =
    await supabaseClient.functions.invoke(
        "send-evaluation-email",
        {
            body: { evaluation }
        }
    );

if (emailError) {
    console.error("Evaluation email error:", emailError);

    evaluationMessage.textContent =
        "تم حفظ تقييمك، لكن تعذر إرسال إشعار البريد.";

    evaluationMessage.style.color = "#F2A0A0";

} else {
    evaluationMessage.textContent =
        "شكراً لك! تم إرسال تقييمك بنجاح 💙";

    evaluationMessage.style.color = "#9BD6B0";
}

evaluationForm.reset();

        } catch (error) {

            console.error("Evaluation error:", error);

            evaluationMessage.textContent =
                "تعذر إرسال التقييم. يرجى المحاولة مرة أخرى.";

            evaluationMessage.style.color = "#F2A0A0";

        } finally {

            evaluationSubmit.disabled = false;
            evaluationSubmit.textContent = "إرسال التقييم ✦";

        }
    });
}
