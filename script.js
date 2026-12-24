
/* =====================================
   MCC - MEMBERS
===================================== */

const members = [
    {
        id: 1,
        name: "بن سرحان مروى",
        position: "نائبة رئيسة النادي",
        specialty: "أدب عربي - لسانيات الخطاب",
        branch: "التنشيط والتقديم",
        image: "marwa.webp",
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
        image: "sabah.jpg",
        skills: []
    },
    {
        id: 3,
        name: "Hassani Soumia",
        specialty: "informatique",
        branch: "التنشيط والتقديم",
        image: "soumia.jpg",
        skills: ["Programmation"]
    },
    {
        id: 4,
        name: "Meghazi Aya Nessrin",
        specialty: "STAPS",
        branch: "التنشيط",
        image: "aya.jpg",
        skills: []
    },
    {
        id: 5,
        name: "Bernou Douaa",
        specialty: "Management des Systèmes d’Information de Santé",
        branch: "التصوير والمونتاج",
        image: "douaa.jpg",
        skills: []
    },
    {
        id: 6,
        name: "MAZOUZI ALI",
        specialty: "STAPS",
        branch: "التصوير والمونتاج",
        image: "ali.jpg",
        skills: [
            "التنسيق المكتبي (Microsoft Word): كتابة وتنسيق البحوث الأكاديمية، التقارير، ومذكرات التخرج",
            "العروض التقديمية (Microsoft PowerPoint): إعداد وتصميم عروض تقديمية منظمة وجذابة للمناقشات والمشاريع",
            "التصميم الجرافيكي (Canva): تصميم المنشورات الرقمية، كروت الدعوة، والملصقات بأسلوب احترافي"
        ]
    },
    {
        id: 7,
        name: "Belhadj Mohamed Rayen",
        specialty: "Management des Systèmes d’Information de Santé",
        branch: "التصوير والمونتاج",
        image: "rayen.jpg",
        skills: []
    },
    {
        id: 8,
        name: "Safri Aymen",
        specialty: "Management des Systèmes d’Information de Santé",
        branch: "التنشيط",
        image: "aymen.jpg",
        skills: []
    },
    {
        id: 9,
        name: "Belfar Yahia",
        specialty: "Sociologie de la Communication",
        branch: "التصوير والمونتاج",
        image: "yahia.jpg",
        skills: []
    },
    {
        id: 10,
        name: "Leila Ben Zaher",
        specialty: "English",
        branch: "الإلقاء والتنشيط",
        image: "leila.jpg",
        skills: []
    },
    {
        id: 11,
        name: "Touinekh Miyada",
        specialty: "English",
        branch: "التقديم والتنشيط",
        image: "miyada.jpg",
        skills: []
    },
    {
        id: 12,
        name: "Karima Zouati",
        specialty: "English",
        branch: "التصوير والمونتاج",
        image: "Zouati.jpg",
        skills: []
    },
    {
        id: 13,
        name: "Boudia Hiba",
        specialty: "English",
        branch: "التقديم والتنشيط",
        image: "Hiba.jpg",
        skills: ["تلاوة القرآن", "الإلقاء والخطابة", "الإنشاد"]
    },
    {
        id: 14,
        name: "Nouri chahd malek",
        specialty: "English",
        branch: "التصوير والمونتاج",
        image: "chahd.jpg",
        skills: ["Drawing", "Playing the Guitar"]
    },
    {
        id: 15,
        name: "hanane beanserhane",
        specialty: "Management des Systèmes d’Information de Santé",
        branch: "التصوير والمونتاج",
        image: "hanane.jpg",
        skills: []
    },
    {
        id: 16,
        name: "Kechout kheireddine",
        specialty: "Clinical psychology",
        branch: "التصوير والتنظيم",
        image: "Kechout.jpg",
        skills: []
    },
    {
        id: 17,
        name: "Mohamed Djedid",
        specialty: "STAPS",
        branch: "التصوير والمونتاج",
        image: "Djedid.jpg",
        skills: []
    },
    {
        id: 18,
        name: "Bouafia nour",
        specialty: "ENGLISH",
        branch: "التصوير والمونتاج",
        image: "nour.jpg",
        skills: []
    }
];

// 18 عضواً + بطاقتان فارغتان = 20 بطاقة
const emptyMembers = Array.from({ length: 2 }, (_, index) => ({
    id: members.length + index + 1,
    empty: true
}));

/* =====================================
   MEMBERS - IMAGE PATHS
===================================== */

function getMemberImagePath(filename) {
    return `/images/members/${filename}`;
}

function createMemberAvatar(member, targetClass = "member-avatar") {
    const avatar = document.createElement("div");
    avatar.className = targetClass;

    if (member.image) {
        const image = document.createElement("img");
        image.src = getMemberImagePath(member.image);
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

/* =====================================
   MEMBERS - MODAL
===================================== */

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

    if (modalAvatar) {
        modalAvatar.innerHTML = "";

        if (member.image) {
            const image = document.createElement("img");
            image.src = getMemberImagePath(member.image);
            image.alt = member.name;

            image.onerror = () => {
                modalAvatar.innerHTML = "";
                modalAvatar.textContent = member.name.charAt(0).toUpperCase();
            };

            modalAvatar.appendChild(image);
        } else {
            modalAvatar.textContent = member.name.charAt(0).toUpperCase();
        }
    }

    if (modalName) modalName.textContent = member.name;
    if (modalPosition) modalPosition.textContent = member.position || "عضو بالنادي";
    if (modalSpecialty) modalSpecialty.textContent = `التخصص: ${member.specialty || "غير محدد"}`;
    if (modalBranch) modalBranch.textContent = `الفرع: ${member.branch || "غير محدد"}`;

    if (modalSkills) {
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
    }

    if (modalAchievementsList) {
        modalAchievementsList.innerHTML = "";

        if (member.achievements && member.achievements.length) {
            if (modalAchievements) modalAchievements.style.display = "block";

            member.achievements.forEach(section => {
                const sectionDiv = document.createElement("div");
                sectionDiv.className = "achievement-section";

                const title = document.createElement("h4");
                title.textContent = section.title;

                const list = document.createElement("ul");

                section.items.forEach(itemText => {
                    const item = document.createElement("li");
                    item.textContent = itemText;
                    list.appendChild(item);
                });

                sectionDiv.appendChild(title);
                sectionDiv.appendChild(list);
                modalAchievementsList.appendChild(sectionDiv);
            });

            if (modalExperienceAreas) {
                modalExperienceAreas.textContent = member.experienceAreas || "";
            }
        } else {
            if (modalAchievements) modalAchievements.style.display = "none";
            if (modalExperienceAreas) modalExperienceAreas.textContent = "";
        }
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

/* =====================================
   NAVIGATION
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("active");
        menuToggle?.classList.remove("active");
    });
});

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }
});

/* =====================================
   SUPABASE CONFIGURATION
===================================== */

const SUPABASE_URL = "https://vxabvfrdajpyoyyufgjo.supabase.co";
const SUPABASE_KEY = "sb_publishable_OIjBskXxjMDmyIyW0Tkyaw_yAReiiyd";

const supabaseClient = window.supabase?.createClient
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

function getFormValue(formData, name) {
    const value = formData.get(name);
    return value == null ? "" : String(value).trim();
}

function showMessage(element, message, color) {
    if (!element) return;

    element.textContent = message;
    element.style.color = color;
}

/* =====================================
   JOIN FORM
===================================== */

const joinForm = document.getElementById("join-form");
const joinMessage = document.getElementById("join-message");
const joinSubmit = document.getElementById("join-submit");

if (joinForm) {
    joinForm.addEventListener("submit", async event => {
        event.preventDefault();

        if (!supabaseClient) {
            showMessage(joinMessage, "تعذر الاتصال بالخدمة. يرجى تحديث الصفحة والمحاولة مجدداً.", "#F2A0A0");
            return;
        }

        if (!joinSubmit || !joinMessage) return;

        showMessage(joinMessage, "", "");

        joinSubmit.disabled = true;
        joinSubmit.textContent = "جارٍ إرسال طلبك...";

        const formData = new FormData(joinForm);

        const application = {
            first_name: getFormValue(formData, "first_name"),
            last_name: getFormValue(formData, "last_name"),
            age: Number(getFormValue(formData, "age")),
            specialty: getFormValue(formData, "specialty"),
            study_level: getFormValue(formData, "study_level"),
            phone: getFormValue(formData, "phone"),
            email: getFormValue(formData, "email"),
            media_field: getFormValue(formData, "media_field"),
            experience: getFormValue(formData, "experience"),
            motivation: getFormValue(formData, "motivation"),
            contribution: getFormValue(formData, "contribution"),
            creative_idea: getFormValue(formData, "creative_idea"),
            teamwork: getFormValue(formData, "teamwork"),
            commitment: getFormValue(formData, "commitment"),
            why_choose_me: getFormValue(formData, "why_choose_me"),
            skills: getFormValue(formData, "skills")
        };

        try {
            const { error } = await supabaseClient
                .from("join_requests")
                .insert([application]);

            if (error) throw error;

            const { error: emailError } = await supabaseClient.functions.invoke(
                "send-application-email",
                {
                    body: { application }
                }
            );

            if (emailError) {
                console.error("Email error:", emailError);

                showMessage(
                    joinMessage,
                    "تم حفظ طلبك بنجاح، لكن تعذر إرسال إشعار البريد.",
                    "#F2A0A0"
                );
            } else {
                showMessage(
                    joinMessage,
                    "تم إرسال طلبك بنجاح! شكراً لاهتمامك بالانضمام إلى عائلتنا الإعلامية 💙",
                    "#9BD6B0"
                );
            }

            joinForm.reset();

        } catch (error) {
            console.error("Join form error:", error);

            showMessage(
                joinMessage,
                "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى أو التأكد من الاتصال بالإنترنت.",
                "#F2A0A0"
            );

        } finally {
            joinSubmit.disabled = false;
            joinSubmit.textContent = "إرسال طلب الانضمام";
        }
    });
}

/* =====================================
   GALLERY LIGHTBOX
===================================== */

document.addEventListener("click", event => {
    const lightbox =
        document.getElementById("imageLightbox") ||
        document.getElementById("image-lightbox");

    const lightboxImage =
        document.getElementById("lightboxImage") ||
        document.getElementById("lightbox-image");

    if (!lightbox || !lightboxImage) return;

    const closeButton = event.target.closest(".lightbox-close");

    if (closeButton || event.target === lightbox) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        return;
    }

    const image = event.target.closest(".gallery-grid img");

    if (image) {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }
});

/* =====================================
   EVALUATION FORM
===================================== */

const evaluationForm = document.getElementById("evaluation-form");
const evaluationMessage = document.getElementById("evaluation-message");
const evaluationSubmit = document.getElementById("evaluation-submit");

if (evaluationForm) {
    evaluationForm.addEventListener("submit", async event => {
        event.preventDefault();

        if (!supabaseClient) {
            showMessage(evaluationMessage, "تعذر الاتصال بالخدمة. يرجى تحديث الصفحة والمحاولة مجدداً.", "#F2A0A0");
            return;
        }

        if (!evaluationSubmit || !evaluationMessage) return;

        showMessage(evaluationMessage, "", "");

        evaluationSubmit.disabled = true;
        evaluationSubmit.textContent = "جارٍ إرسال التقييم...";

        const formData = new FormData(evaluationForm);

        const evaluation = {
            name: getFormValue(formData, "name"),
            evaluator_role: getFormValue(formData, "role"),
            rating: Number(getFormValue(formData, "rating")),
            opinion: getFormValue(formData, "opinion"),
            activities: getFormValue(formData, "activities"),
            strengths: getFormValue(formData, "strengths"),
            improvements: getFormValue(formData, "improvements"),
            future_activities: getFormValue(formData, "future_activities"),
            message: getFormValue(formData, "message")
        };

        try {
            const { error } = await supabaseClient
                .from("mcc_evaluations")
                .insert([evaluation]);

            if (error) throw error;

            const { error: emailError } = await supabaseClient.functions.invoke(
                "send-evaluation-email",
                {
                    body: { evaluation }
                }
            );

            if (emailError) {
                console.error("Evaluation email error:", emailError);

                showMessage(
                    evaluationMessage,
                    "تم حفظ تقييمك، لكن تعذر إرسال إشعار البريد.",
                    "#F2A0A0"
                );
            } else {
                showMessage(
                    evaluationMessage,
                    "شكراً لك! تم إرسال تقييمك بنجاح 💙",
                    "#9BD6B0"
                );
            }

            evaluationForm.reset();

        } catch (error) {
            console.error("Evaluation error:", error);

            showMessage(
                evaluationMessage,
                "تعذر إرسال التقييم. يرجى المحاولة مرة أخرى.",
                "#F2A0A0"
            );

        } finally {
            evaluationSubmit.disabled = false;
            evaluationSubmit.textContent = "إرسال التقييم ✦";
        }
    });
}

/* =====================================
   PAGE INITIALIZATION
===================================== */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", displayMembers);
} else {
    displayMembers();
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMemberModal();

        const lightbox =
            document.getElementById("imageLightbox") ||
            document.getElementById("image-lightbox");

        if (lightbox) {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        }
    }
});
