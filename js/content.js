/**
 * ============================================================================
 * PHP // POV — TỆP NỘI DUNG & CẤU HÌNH TRANG WEB (CONTENT & CONFIG)
 * ============================================================================
 * HƯỚNG DẪN TÙY BIẾN NHANH (QUICK CUSTOMIZATION):
 * 1. Sửa tên, lời giới thiệu, lời chào của linh vật, và tuyên ngôn cá nhân tại
 *    đối tượng SITE_CONFIG bên dưới.
 * 2. Thêm bài viết / dự án / buổi tập thể dục mới trực tiếp vào INITIAL_ENTRIES
 *    HOẶC bấm nút "+ Thêm nội dung" trên giao diện web rồi xuất lại file này!
 * ============================================================================
 */

window.POV_DATA = {
  SITE_CONFIG: {
    brandMark: "PHP // POV",
    issue: {
      vi: "SỐ 01",
      en: "ISSUE 01"
    },
    author: {
      name: "Phạm Hữu Phước", // <-- Đổi thành tên của bạn / Your name here
      role: {
        vi: "Người làm màu, dãi bày những suy nghĩ và chút chút khoe mẽ hhh.",
        en: "A bit dramatic, loves rambling in prose, and low-key showing off haha."
      },
      bio: {
        vi: "Mình xây dựng góc nhỏ này như một xưởng nghĩ độc lập, và tất nhiên là góc nhỏ này là góc nhìn của mình nên nó cũng có thể đúng, cũng có thể sai và cũng có thể không đúng và không sai '-'. Thế nên nếu là góc nhìn phù hợp với bạn thì hãy cộng một tương tác thôi chứ nhỉ.",
        en: "I built this little corner as an independent thinking studio. Naturally, everything here is just my own perspective — it might be right, it might be wrong, or somewhere in between '-'. So if a take resonates with you, feel free to drop a +1!"
      },
      focusTags: {
        vi: ["Chill chill", "Vui Vui", "Nhìn Nhìn", "Ngẫm Ngẫm"],
        en: ["Chill chill", "Happy Happy", "Look Look", "Think Think"]
      },
      socialLinks: [
        { label: "Email", url: "mailto:phulamphuocphuong4@gmail.com" },
        { label: "GitHub", url: "https://github.com" },
        { label: "Substack / RSS", url: "#perspectives" }
      ]
    },
    hero: {
      eyebrow: {
        vi: "SỔ TAY PHP",
        en: "PHP NOTEBOOK // PHP ZINE"
      },
      titleParts: {
        vi: { before: "Nơi lưu giữ những ", accent: "thứ bình thường", after: " của một con người tầm thường." },
        en: { before: "A place keeping the ", accent: "ordinary things", after: " of an ordinary person." }
      },
      subtitle: {
        vi: "Cuộc sống muôn màu và có nhiều khóc nhìn khác nhau của mỗi người và điều đó đã thôi thúc xã hội trở nên thú vị và không ngừng phát triển. Một không gian, một sự thú vị từ mình sẽ ở đây, nơi sẽ lưu lại những suy nghĩ bất chợt, những góc nhìn qua từng ngày qua từng câu chuyện và sự bắt gặp.",
        en: "Life is colorful and full of different perspectives — and that diversity is what keeps society interesting and constantly evolving. Here is my own little space of curiosity, capturing fleeting thoughts and everyday perspectives from stories and chance encounters."
      }
    },
    mascot: {
      hint: {
        vi: "Chạm vào mình !",
        en: "Tap me to wave!"
      },
      greetings: [
        {
          vi: "Chào bạn ghé nhà PHP! Hôm nay của bạn ổn cả chứ? 👋",
          en: "Welcome to PHP's corner! Hope your day is going alright? 👋"
        },
        {
          vi: "Ở đây có góc nhìn, dự án lặt vặt & nhịp sống ⚡",
          en: "Inside: candid perspectives, passion projects & daily workout vibes ⚡"
        },
        {
          vi: "Nhớ uống đủ nước và vận động một chút cho khỏe người nha! 💪",
          en: "Quick reminder: drink some water and move your body a bit today! 💪"
        },
        {
          vi: "Có thể đúng, có thể sai — miễn là chính mình ✨",
          en: "Could be right, could be wrong — as long as I stay true to myself ✨"
        },
        {
          vi: "Cảm ơn vì sự xuất hiện của bạn tại đây. Đã lỡ gặp nhau rồi thì hãy khám phá những điều ở bên dưới nha! ",
          en: "Thanks for showing up here. Since our paths have already crossed, scroll down and explore what's below!"
        }
      ]
    },
    fitnessShowcase: {
      // Thay đường dẫn ảnh vào 4 ô bên dưới (ảnh đặt trong thư mục assets/)
      photos: [
        {
          src: "assets/workout-hero.jpg",
          label: { vi: "Ảnh 01", en: "Photo 01" },
          alt: {
            vi: "Ảnh tự tập tại nhà của Hữu Phước",
            en: "Huu Phuoc training at home"
          }
        },
        {
          src: "assets/anh-2.jpg",
          label: { vi: " ảnh 02", en: "photo 02" },
          alt: { vi: "Hoạt động 02", en: "Activity 02" }
        },
        {
          src: "",
          label: { vi: "ảnh 03", en: "photo 03" },
          alt: { vi: "Hoạt động 03", en: "Activity 03" }
        },
        {
          src: "",
          label: { vi: "+ Thêm ảnh 04", en: "+ Add photo 04" },
          alt: { vi: "Hoạt động 04", en: "Activity 04" }
        }
      ],
      eyebrow: {
        vi: "03 // THỂ DỤC",
        en: "03 // FITNESS & ACTIVITIES"
      },
      headlineParts: {
        vi: { before: "Vận động & ", accent: "nhịp sống mỗi ngày", after: "." },
        en: { before: "Movement & ", accent: "everyday life", after: "." }
      },
      lead: {
        vi: "Mình cũng chỉ là một đứa ngồi bàn phím cả ngày, chẳng cần thẻ gym đắt tiền hay máy móc cầu kỳ — chỉ cần vài mét vuông góc phòng và sự lì đòn mỗi ngày thôi.",
        en: "I'm just someone sitting at a keyboard all day too — no pricey gym pass, no fancy machines, just a couple square meters at home and daily consistency."
      },
      teaseQuote: {
        vi: "Nếu bạn vẫn đang viện cớ 'bận quá', 'ngại ra phòng gym' hay 'chưa biết tập gì'… thì khỏi tìm lý do nữa nha — mình đang tự tay làm luôn một chiếc app Workout at Home dành cho mấy người thích tập gọn tại nhà giống mình đây 😎",
        en: "Still saying you're 'too busy', 'the gym is too far', or 'don't know where to start'? Out of excuses soon — I'm building my own Workout at Home app for everyone who prefers training right from their room 😎"
      },
      ctaLabel: {
        vi: "Trải nghiệm ngay App PUMP HUB ↗",
        en: "Try PUMP HUB Workout App ↗"
      },
      appUrl: "https://home-workout-pwa-nrp2.vercel.app/",
      statusBadge: {
        vi: "⚡ Đang hoạt động · PUMP HUB (Workout at Home)",
        en: "⚡ Live · PUMP HUB (Workout at Home)"
      }
    },
    marqueeTopics: {
      vi: [
        "Phạm Hữu Phước",
        "Cảm ơn",
        "Vì sự",
        "Xuất hiện",
        "Của bạn",
        "Tại đây"
      ],
      en: [
        "PHAM HUU PHUOC",
        "THANK YOU",
        "FOR",
        "BEING",
        "RIGHT",
        "HERE"
      ]
    },
    manifesto: [
      {
        title: {
          vi: "Nghi ngờ sự đồng thuận dễ dãi",
          en: "Question effortless consensus"
        },
        desc: {
          vi: "Khi mọi người đều lặp lại cùng một câu trả lời hợp thời, đó là lúc cần dừng lại đặt câu hỏi từ gốc rễ.",
          en: "Whenever everyone repeats the same fashionable takeaway, it is time to pause and ask first-principles questions."
        }
      },
      {
        title: {
          vi: "Viết để làm rõ suy nghĩ, không phải để tỏ ra thông thái",
          en: "Write to clarify thought, not to perform certainty"
        },
        desc: {
          vi: "Một bài viết trung thực cho phép bản thân nói 'mình chưa chắc chắn' và thay đổi quan điểm khi có dữ kiện mới.",
          en: "Honest writing leaves room to say 'I am still figuring this out' and revise beliefs as reality shifts."
        }
      },
      {
        title: {
          vi: "Trân trọng những thứ tự tay chăm chút & rèn luyện mỗi ngày",
          en: "Value hand-crafted work and daily physical discipline"
        },
        desc: {
          vi: "Từ giao diện trang web, sản phẩm chuyên môn cho đến từng buổi tập thể dục — bản lĩnh nằm ở sự đều đặn.",
          en: "From code architecture to thirty minutes of daily movement, character is built in consistent small reps."
        }
      }
    ]
  },

  UI_STRINGS: {
    vi: {
      navPerspectives: "Góc nhìn",
      navProjects: "Dự án",
      navFitness: "Thể dục",
      navAbout: "Bản thân",
      btnNewEntry: "+ Thêm nội dung",
      heroExplore: "Khám phá dòng chảy ↓",
      heroProjects: "Xem dự án ✦",
      heroCompose: "Viết bài mới ✦",
      mascotBadge: "CHÀO BẠN",

      perspectivesEyebrow: "01 // GÓC NHÌN",
      perspectivesTitle: "Những lát cắt & suy ngẫm",
      perspectivesDesc: "",
      btnAddPerspective: "+ Viết góc nhìn",

      projectsEyebrow: "02 // Mấy thứ cá nhân lặt vặt ",
      projectsTitle: "Sản phẩm & thử nghiệm",
      projectsDesc: "Nơi lưu lại các dự án công việc chuyên môn, sản phẩm tự tay xây dựng và thử nghiệm sáng tạo.",
      btnAddProject: "+ Thêm dự án",

      fitnessEyebrow: "03 // VẬN ĐỘNG HÀNG NGÀY",
      fitnessTitle: "Nhật ký tập thể dục & rèn sức bền",
      fitnessDesc: "Ghi chép lại những buổi chạy bộ, tập tạ, calisthenics hay giãn cơ mỗi ngày để giữ kỷ luật với cơ thể.",
      btnAddFitness: "+ Ghi buổi tập",
      fitSessions: "Buổi tập",
      fitMinutes: "Tổng phút",
      fitActiveDays: "Ngày hoạt động",
      fitWeekTitle: "NHỊP TẬP 7 NGÀY GẦN NHẤT",
      fitMinUnit: "phút",

      searchPlaceholder: "Tìm tiêu đề, thẻ tag, nội dung...",
      sortNewest: "Mới nhất",
      sortFeatured: "Nổi bật trước",
      sortOldest: "Cũ nhất",
      emptyTitle: "Không tìm thấy nội dung phù hợp.",
      emptyDesc: "Thử xóa bộ lọc hoặc viết một góc nhìn mới cho chủ đề này.",
      emptyProjectsDesc: "Chưa có dự án nào khớp với bộ lọc hiện tại.",
      emptyFitnessDesc: "Chưa có buổi tập nào ở bộ lọc này. Hãy ghi lại buổi tập hôm nay!",
      btnResetFilters: "Xóa bộ lọc",
      manifestoEyebrow: "TUYÊN NGÔN CÁ NHÂN",
      manifestoTitle: "Những điều mình tin khi viết & quan sát",
      authorLabel: "TÁC GIẢ",
      footerStatement: "Viết để hiểu mình nghĩ gì. Chia sẻ để tìm người cùng tần số.",
      footerNote: "Tự host, không thuật toán, không theo dõi.",
      btnManageData: "Quản lý & Xuất dữ liệu",
      btnSwitchLang: "Switch to English",
      btnCopyLink: "Sao chép link",
      btnEdit: "Sửa",
      btnDelete: "Xóa",
      btnOpenExternal: "Mở liên kết gốc ↗",
      btnOpenProject: "Mở dự án ↗",
      tabCompose: "✦ Viết / Sửa nội dung",
      tabData: "⇩ Lưu trữ & Xuất file",
      composeHeading: "Thêm nội dung mới",
      composeEditHeading: "Chỉnh sửa nội dung",
      composeHint: "Nội dung mới được lưu ngay vào trình duyệt. Bạn có thể dùng tab 'Lưu trữ & Xuất file' để tải file content.js cập nhật vào mã nguồn.",

      lblSection: "Chuyên mục lớn",
      secPerspective: "01. Góc nhìn & Quan điểm",
      secProject: "02. Dự án cá nhân & Chuyên môn",
      secFitness: "03. Tập thể dục hàng ngày",
      lblType: "Định dạng / Phân loại",
      lblTheme: "Màu thẻ",
      lblDate: "Ngày đăng",
      lblDuration: "Thời lượng tập (phút)",
      lblIntensity: "Cường độ",
      intensityEasy: "Nhẹ nhàng",
      intensityMedium: "Vừa sức",
      intensityHigh: "Cường độ cao",
      lblTags: "Thẻ tag (cách nhau bằng dấu phẩy)",
      lblMeta: "Thông tin phụ (Vai trò / Tác giả / Mục tiêu)",
      lblExternalUrl: "Liên kết ngoài (tùy chọn)",
      lblImageUrl: "URL ảnh bìa (tùy chọn)",
      lblFeatured: "Đánh dấu nổi bật (hiển thị thẻ lớn hơn)",
      lblTitleVi: "Tiêu đề (VI)",
      lblExcerptVi: "Tóm tắt ngắn (VI)",
      lblBodyVi: "Nội dung chi tiết (VI)",
      lblTitleEn: "Title (EN)",
      lblExcerptEn: "Short excerpt (EN)",
      lblBodyEn: "Full body (EN)",

      typeAll: "Tất cả",
      typeEssay: "Bài luận",
      typeNote: "Ghi chú",
      typeCurated: "Sưu tầm",
      typeMoment: "Trích dẫn",
      typeProfessional: "Chuyên môn",
      typePersonal: "Cá nhân",
      typeExperiment: "Thử nghiệm",
      typeRunning: "Chạy bộ",
      typeStrength: "Sức mạnh / Tạ",
      typeCalisthenics: "Calisthenics",
      typeMobility: "Giãn cơ / Yoga",

      themePaper: "Giấy kem (Paper)",
      themeVermilion: "Đỏ son (Vermilion)",
      themeVolt: "Vàng chanh (Volt)",
      themeCobalt: "Xanh Cobalt",
      themeInk: "Đen mực (Ink)",
      btnCancel: "Hủy",
      btnSaveEntry: "Lưu nội dung ✦",
      dataHeading: "Đồng bộ & Sao lưu dữ liệu",
      dataHint: "Trang web chạy hoàn toàn tĩnh (không cần backend). Khi viết xong bài mới trên trình duyệt, bạn có thể xuất file content.js để ghi đè vào thư mục js/content.js và đẩy lên host.",
      exportJsTitle: "1. Tải file js/content.js hoàn chỉnh",
      exportJsDesc: "Xuất toàn bộ cấu hình + bài viết hiện có thành file JavaScript chuẩn để thay thế js/content.js.",
      btnExportJs: "Tải xuống content.js",
      backupJsonTitle: "2. Sao lưu & Khôi phục JSON",
      backupJsonDesc: "Xuất file JSON để lưu dự phòng hoặc nhập lại từ bản sao lưu trước đó.",
      btnExportJson: "Xuất JSON",
      btnImportJson: "Nhập JSON",
      resetTitle: "3. Khôi phục nội dung mẫu ban đầu",
      resetDesc: "Xóa dữ liệu đã chỉnh sửa trong trình duyệt và quay về danh sách bài mẫu từ js/content.js.",
      btnResetData: "Khôi phục mặc định",
      featuredBadge: "NỔI BẬT",
      readMore: "Xem chi tiết →",
      minRead: "phút đọc",
      statPerspectives: "Góc nhìn",
      statProjects: "Dự án",
      statFitness: "Tập tại nhà",
      toastSaved: "Đã lưu nội dung mới vào trình duyệt!",
      toastUpdated: "Đã cập nhật nội dung!",
      toastDeleted: "Đã xóa nội dung.",
      toastRestored: "Đã khôi phục nội dung!",
      btnUndo: "Hoàn tác",
      toastCopied: "Đã sao chép liên kết bài viết!",
      toastExportedJs: "Đã tải xuống file content.js mới!",
      toastExportedJson: "Đã tải xuống bản sao lưu JSON!",
      toastImportedJson: "Đã nhập dữ liệu thành công!",
      toastImportError: "File JSON không hợp lệ hoặc sai cấu trúc.",
      toastValidationError: "Vui lòng nhập ít nhất tiêu đề tiếng Việt hoặc tiếng Anh.",
      toastReset: "Đã khôi phục toàn bộ nội dung mẫu ban đầu.",
      confirmDelete: "Bạn chắc chắn muốn xóa nội dung này?",
      confirmReset: "Xóa mọi thay đổi lưu trên trình duyệt và quay về dữ liệu mẫu?"
    },
    en: {
      navPerspectives: "Perspectives",
      navProjects: "Projects",
      navFitness: "Fitness",
      navAbout: "About",
      btnNewEntry: "+ New Entry",
      heroExplore: "Explore the stream ↓",
      heroProjects: "View projects ✦",
      heroCompose: "Write new entry ✦",
      mascotBadge: "SAY HI // MASCOT",

      perspectivesEyebrow: "01 // PERSPECTIVES",
      perspectivesTitle: "Slices of life & reflections",
      perspectivesDesc: "",
      btnAddPerspective: "+ Add Perspective",

      projectsEyebrow: "02 // PERSONAL BITS & BUILDS",
      projectsTitle: "Products & experiments",
      projectsDesc: "A dedicated space for professional milestones, personal software builds, and creative experiments.",
      btnAddProject: "+ Add Project",

      fitnessEyebrow: "03 // DAILY MOVEMENT LOG",
      fitnessTitle: "Daily exercise & consistency tracker",
      fitnessDesc: "Logging daily runs, strength training, calisthenics, and mobility sessions to stay accountable.",
      btnAddFitness: "+ Log Workout",
      fitSessions: "Sessions",
      fitMinutes: "Total mins",
      fitActiveDays: "Active days",
      fitWeekTitle: "LATEST 7-DAY WORKOUT PULSE",
      fitMinUnit: "min",

      searchPlaceholder: "Search titles, tags, ideas...",
      sortNewest: "Newest first",
      sortFeatured: "Featured first",
      sortOldest: "Oldest first",
      emptyTitle: "No matching entries found.",
      emptyDesc: "Try clearing your filters or write a fresh perspective on this topic.",
      emptyProjectsDesc: "No projects match your current filter.",
      emptyFitnessDesc: "No workouts logged under this filter yet. Add today's session!",
      btnResetFilters: "Reset filters",
      manifestoEyebrow: "PERSONAL MANIFESTO",
      manifestoTitle: "Principles I write and observe by",
      authorLabel: "AUTHOR // CREATOR",
      footerStatement: "Write to discover what I truly think. Share to find kindred minds.",
      footerNote: "Self-hosted, zero algorithms, zero tracking.",
      btnManageData: "Manage & Export Data",
      btnSwitchLang: "Chuyển sang Tiếng Việt",
      btnCopyLink: "Copy link",
      btnEdit: "Edit",
      btnDelete: "Delete",
      btnOpenExternal: "Open external link ↗",
      btnOpenProject: "Open ↗",
      tabCompose: "✦ Compose / Edit",
      tabData: "⇩ Storage & Export",
      composeHeading: "Add a new entry",
      composeEditHeading: "Edit entry",
      composeHint: "New entries save immediately in your browser. Use the 'Storage & Export' tab to download an updated content.js for your source code.",

      lblSection: "Section",
      secPerspective: "01. Perspectives & Opinions",
      secProject: "02. Personal & Professional Projects",
      secFitness: "03. Daily Exercise",
      lblType: "Format / Category",
      lblTheme: "Card Accent",
      lblDate: "Date",
      lblDuration: "Duration (minutes)",
      lblIntensity: "Intensity",
      intensityEasy: "Easy",
      intensityMedium: "Medium",
      intensityHigh: "High",
      lblTags: "Tags (comma-separated)",
      lblMeta: "Metadata (Role / Book author / Goal)",
      lblExternalUrl: "External URL (optional)",
      lblImageUrl: "Cover image URL (optional)",
      lblFeatured: "Feature this entry (larger card)",
      lblTitleVi: "Title (VI)",
      lblExcerptVi: "Short excerpt (VI)",
      lblBodyVi: "Full body (VI)",
      lblTitleEn: "Title (EN)",
      lblExcerptEn: "Short excerpt (EN)",
      lblBodyEn: "Full body (EN)",

      typeAll: "All",
      typeEssay: "Essays",
      typeNote: "Notes",
      typeCurated: "Curated",
      typeMoment: "Quotes",
      typeProfessional: "Professional",
      typePersonal: "Personal",
      typeExperiment: "Experiments",
      typeRunning: "Running",
      typeStrength: "Strength",
      typeCalisthenics: "Calisthenics",
      typeMobility: "Mobility",

      themePaper: "Cream Paper",
      themeVermilion: "Vermilion Red",
      themeVolt: "Acid Volt",
      themeCobalt: "Cobalt Blue",
      themeInk: "Deep Ink",
      btnCancel: "Cancel",
      btnSaveEntry: "Save entry ✦",
      dataHeading: "Sync & Backup Your Content",
      dataHint: "This site is 100% static (no backend needed). After writing in your browser, export content.js to replace js/content.js before deploying.",
      exportJsTitle: "1. Download updated js/content.js",
      exportJsDesc: "Exports your config + all current entries as a ready-to-use JavaScript file for js/content.js.",
      btnExportJs: "Download content.js",
      backupJsonTitle: "2. JSON Backup & Restore",
      backupJsonDesc: "Download a JSON backup or restore entries from a previous export.",
      btnExportJson: "Export JSON",
      btnImportJson: "Import JSON",
      resetTitle: "3. Reset to initial sample entries",
      resetDesc: "Clears browser edits and restores the default entries from js/content.js.",
      btnResetData: "Reset to defaults",
      featuredBadge: "FEATURED",
      readMore: "View details →",
      minRead: "min read",
      statPerspectives: "Perspectives",
      statProjects: "Projects",
      statFitness: "Home Gym",
      toastSaved: "Saved new entry to browser storage!",
      toastUpdated: "Entry updated!",
      toastDeleted: "Entry deleted.",
      toastRestored: "Entry restored!",
      btnUndo: "Undo",
      toastCopied: "Entry link copied to clipboard!",
      toastExportedJs: "Downloaded updated content.js!",
      toastExportedJson: "Downloaded JSON backup!",
      toastImportedJson: "Imported entries successfully!",
      toastImportError: "Invalid JSON file or structure.",
      toastValidationError: "Please provide at least a Vietnamese or English title.",
      toastReset: "Restored initial sample entries.",
      confirmDelete: "Are you sure you want to delete this entry?",
      confirmReset: "Clear all browser edits and restore default sample entries?"
    }
  },

  INITIAL_ENTRIES: [
    /* ======================================================================
       01. GÓC NHÌN & QUAN ĐIỂM (PERSPECTIVES)
       ====================================================================== */
    {
      id: "slow-thinking-in-fast-feeds",
      section: "perspective",
      type: "essay",
      theme: "paper",
      featured: true,
      date: "2026-11-24",
      tags: ["tư duy", "internet", "viết lách"],
      meta: {
        vi: "Bài luận · 4 phút",
        en: "Essay · 4 min"
      },
      externalUrl: "",
      imageUrl: "",
      title: {
        vi: "Tại sao mình rời khỏi cuộc đua phản ứng nhanh trên mạng xã hội?",
        en: "Why I stepped out of the instant-opinion race online"
      },
      excerpt: {
        vi: "Khi mọi sự kiện đều đòi hỏi ta phải có quan điểm chỉ sau năm phút đọc lướt, thứ đầu tiên biến mất không phải là thông tin — mà là chiều sâu của sự thấu cảm.",
        en: "When every headline demands an instant take after five minutes of skimming, the first casualty is not information — it is the depth of nuance and empathy."
      },
      body: {
        vi: `Chúng ta đang sống trong một nền kinh tế chú ý thưởng rất hậu hĩnh cho người nói sớm nhất, to nhất và dứt khoát nhất. Nhưng suy nghĩ chín chắn thì hiếm khi đi cùng tốc độ.

## Cái bẫy của "quan điểm tức thì"

Mỗi lần một chủ đề nóng nổ ra, bảng tin lập tức chia thành hai phe rõ rệt. Nếu bạn chần chừ không phát biểu, bạn dễ cảm thấy mình bị tụt hậu. Nhưng sự thật là: phần lớn những nhận định sắc sảo nhất mà mình từng đọc đều được viết sau khi cơn sốt đã qua đi vài tuần, thậm chí vài năm.

> Viết trên trang cá nhân cho phép mình được quyền nghĩ chậm lại, kiểm chứng lại, và thừa nhận những vùng xám mà một dòng trạng thái 280 ký tự không thể chứa nổi.

## Xây một ngôi nhà riêng thay vì thuê trọ thuật toán

Trang web này là cách mình giành lại nhịp thở cho tư duy:
- Không có nút đếm lượt thích để mình phải viết chiều lòng đám đông.
- Không có dòng thời gian trôi mất sau 24 giờ — một ghi chú hôm nay vẫn có thể nối dài thành bài luận vào năm sau.
- Mọi định dạng đều có chỗ đứng: từ một bài phân tích dài đến vài dòng trích dẫn vừa gạch chân trong sách.`,
        en: `We live in an attention economy that handsomely rewards whoever speaks earliest, loudest, and most definitively. Yet clear thinking rarely travels at viral speed.

## The trap of instant takes

Whenever a heated topic breaks, feeds split into neat opposing camps within minutes. Hesitate to chime in, and it feels like falling behind. Still, nearly every insight that stayed with me over the years was written weeks or months after the noise settled.

> Keeping a personal site restores my permission to think slowly, fact-check my own biases, and sit with grey areas that a 280-character post flattens out.

## Owning a studio instead of renting an algorithm

This website is how I reclaim a calmer cadence for thought:
- No like counters nudging me to write for applause.
- No 24-hour expiration — a quick note today can mature into an essay next year.
- Room for every format: from long essays to a single underlined quote from a book.`
      }
    },
    {
      id: "ai-taste-and-curation",
      section: "perspective",
      type: "note",
      theme: "volt",
      featured: false,
      date: "2026-11-20",
      tags: ["công nghệ", "gu thẩm mỹ", "AI"],
      meta: {
        vi: "Ghi chú #42",
        en: "Note #42"
      },
      externalUrl: "",
      imageUrl: "",
      title: {
        vi: "Khi nội dung có thể tạo ra vô hạn, 'gu chọn lọc' mới là tài sản hiếm",
        en: "When content becomes infinite, curation and taste become the real scarcity"
      },
      excerpt: {
        vi: "AI giúp việc sản xuất chữ nghĩa và hình ảnh rẻ đi gần như bằng 0. Điều đắt giá nhất còn lại là câu hỏi: tại sao thứ này đáng tồn tại?",
        en: "AI drives the marginal cost of generating words and visuals close to zero. What remains valuable is knowing why something deserves to exist."
      },
      body: {
        vi: `Trong thế giới mà ai cũng có thể tạo ra 10 bài viết trong một phút, giá trị không còn nằm ở lượng chữ bạn xuất bản, mà ở bộ lọc của bạn.

Gu thẩm mỹ thực chất là tổng hòa của những thứ bạn từng từ chối. Biết bỏ đi chín phần thừa để giữ lại một ý thật sự có xương sống — đó là thứ máy móc không thể sống thay bạn.

- Đọc ít hơn nhưng đọc kỹ hơn.
- Lưu lại lý do vì sao một tác phẩm chạm vào bạn, thay vì chỉ bấm lưu cho có.`,
        en: `In a world where anyone can generate ten articles a minute, value shifts away from production volume toward editorial judgment.

Taste is really the sum of everything you choose to leave out. Knowing how to cut nine clever paragraphs to keep one honest insight requires lived experience a model cannot borrow.

- Read fewer things, more slowly.
- Record why a piece moved you instead of hoarding bookmarks.`
      }
    },
    {
      id: "curated-burnout-society",
      section: "perspective",
      type: "curated",
      theme: "cobalt",
      featured: false,
      date: "2026-11-15",
      tags: ["sách", "triết học", "xã hội"],
      meta: {
        vi: "Sách · Byung-Chul Han",
        en: "Book · Byung-Chul Han"
      },
      externalUrl: "https://en.wikipedia.org/wiki/Byung-Chul_Han",
      imageUrl: "",
      title: {
        vi: "Xã hội kiệt sức (The Burnout Society) — Căn bệnh tự bóc lột mang tên 'tối ưu hóa'",
        en: "The Burnout Society — Self-exploitation disguised as self-optimization"
      },
      excerpt: {
        vi: "Một cuốn sách mỏng nhưng sắc như dao mổ: ta không còn cần ông chủ cầm roi thúc ép, vì ta đã tự biến mình thành người quản lý khắt khe nhất.",
        en: "A razor-thin philosophy book with surgical clarity: we no longer need an external taskmaster, because we have turned ourselves into our own harshest manager."
      },
      body: {
        vi: `Điểm khiến mình dừng lại lâu nhất trong cuốn sách nhỏ của Byung-Chul Han là sự chuyển dịch từ "xã hội kỷ luật" (bạn phải làm gì) sang "xã hội thành tích" (bạn có thể làm nhiều hơn nữa).

> Kẻ tự bóc lột tin rằng mình đang tự do. Chính ảo giác tự do đó khiến sự kiệt sức trở nên lặng lẽ và khó chữa hơn bao giờ hết.

## Ba điều mình rút ra
- Nghỉ ngơi thực sự không phải là "sạc pin để làm việc hiệu quả hơn", mà là khoảng thời gian hoàn toàn vô dụng theo nghĩa kinh tế.
- Sự nhàm chán sâu sắc là cái nôi của sáng tạo; đừng lấp kín mọi khoảng trống 3 phút chờ đèn đỏ bằng màn hình điện thoại.`,
        en: `What struck me hardest in Byung-Chul Han's slim book is the shift from a disciplinary society ("you must") to an achievement society ("yes, you can always do more").

> The self-exploiter believes they are acting in freedom. That very illusion makes exhaustion quieter and harder to diagnose.

## Three takeaways
- True rest is not "recharging to be productive again" — it is time unapologetically free from utility.
- Deep boredom is the quiet cradle of originality; stop filling every three-minute wait with a glowing screen.`
      }
    },
    {
      id: "essay-cities-and-third-places",
      section: "perspective",
      type: "essay",
      theme: "vermilion",
      featured: true,
      date: "2026-11-04",
      tags: ["đô thị", "quan sát", "cộng đồng"],
      meta: {
        vi: "Bài luận · 5 phút",
        en: "Essay · 5 min"
      },
      externalUrl: "",
      imageUrl: "",
      title: {
        vi: "Những quán cà phê vỉa hè và bài học về 'nơi chốn thứ ba' của người Việt",
        en: "Sidewalk coffee stools and Vietnam's quiet mastery of the 'Third Place'"
      },
      excerpt: {
        vi: "Trước khi khái niệm 'third place' trở thành từ khóa quy hoạch đô thị phương Tây, một vài chiếc ghế nhựa góc phố Sài Gòn hay Hà Nội đã làm tròn vai trò kết nối cộng đồng.",
        en: "Long before urban planners popularized the 'third place', a handful of low plastic stools on a Vietnamese street corner quietly held neighborhoods together."
      },
      body: {
        vi: `Nhà xã hội học Ray Oldenburg gọi nơi nằm giữa nhà ở (nơi thứ nhất) và công sở (nơi thứ hai) là "nơi chốn thứ ba" — nơi người ta gặp gỡ bình đẳng mà không bị áp lực tiêu dùng nặng nề.

## Sự cởi mở của chiếc ghế thấp
Ở nhiều thành phố lớn, muốn ngồi lại một nơi công cộng đẹp bạn thường phải trả một hóa đơn đắt đỏ. Nhưng ở góc phố quen thuộc, chỉ cần một ly cà phê sữa đá, bác xe ôm, cô bán hoa và một lập trình viên có thể ngồi cách nhau nửa mét, cùng nhìn dòng xe buổi sáng.

> Một thành phố đáng sống không chỉ đo bằng chiều cao của những tòa tháp kính, mà bằng số lượng những góc nhỏ nơi người lạ cảm thấy an toàn để ngồi lại cùng nhau.`,
        en: `Sociologist Ray Oldenburg coined the "third place" for spaces between home and work where people gather informally as equals.

## The democracy of a low plastic stool
In many megacities, lingering somewhere pleasant requires an expensive receipt. Yet on a familiar corner in Hanoi or Saigon, one iced coffee lets a courier, a flower vendor, and a software engineer sit elbow to elbow watching the morning rush unfold.

> A city's livability is measured less by the height of its glass towers than by how many corners invite strangers to linger safely side by side.`
      }
    },
    {
      id: "moment-design-is-question",
      section: "perspective",
      type: "moment",
      theme: "paper",
      featured: false,
      date: "2026-10-28",
      tags: ["trích dẫn", "sáng tạo"],
      meta: {
        vi: "Ghi chú bên lề · Sổ tay",
        en: "Marginalia · Notebook"
      },
      externalUrl: "",
      imageUrl: "",
      title: {
        vi: "“Sự rõ ràng không đến từ việc thêm thắt cho đủ đầy, mà từ lòng dũng cảm cắt bỏ những điều khiến ta phân tâm.”",
        en: "“Clarity rarely arrives by adding one more detail; it comes from having the courage to cut what distracts.”"
      },
      excerpt: {
        vi: "Ghi lại bên lề sổ tay sau một buổi dọn dẹp lại toàn bộ những dự án đang làm dở.",
        en: "Jotted in the margins after auditing a dozen half-finished side projects."
      },
      body: {
        vi: `Đôi khi thứ chúng ta thiếu không phải là thêm ý tưởng mới, mà là một buổi chiều ngồi gạch bớt 70% danh sách việc muốn làm để dồn toàn lực cho 30% thực sự có ý nghĩa.`,
        en: `Often what we lack is not a fresh idea, but one quiet afternoon spent crossing out 70% of our wishlist so the remaining 30% can finally breathe.`
      }
    },
    {
      id: "curated-past-lives-film",
      section: "perspective",
      type: "curated",
      theme: "paper",
      featured: false,
      date: "2026-10-19",
      tags: ["điện ảnh", "ký ức", "cảm xúc"],
      meta: {
        vi: "Phim · Celine Song (2023)",
        en: "Film · Celine Song (2023)"
      },
      externalUrl: "https://www.imdb.com/title/tt13238346/",
      imageUrl: "",
      title: {
        vi: "Past Lives (Muôn Kiếp Nhân Duyên) — Vẻ đẹp của những điều không thành lời",
        en: "Past Lives — The quiet ache of things left gently unspoken"
      },
      excerpt: {
        vi: "Không có phản diện, không có kịch tính gào thét — bộ phim giữ chân người xem bằng những khoảng lặng giữa hai ngôn ngữ và hai phiên bản của một con người.",
        en: "No villains, no melodrama — Celine Song's debut holds you through the quiet pauses between two languages and two parallel versions of a life."
      },
      body: {
        vi: `Điều mình yêu nhất ở Past Lives là sự tử tế dành cho cả ba nhân vật. Không ai ích kỷ, không ai phản bội, chỉ có thời gian và những ngã rẽ địa lý âm thầm định hình nên hai con người khác nhau.

## Chi tiết đắt giá
Khoảnh khắc hai nhân vật chính đứng đợi xe ở cuối phim — khi không còn cần phải nói thêm điều gì — nhắc ta rằng trưởng thành đôi khi là học cách tiễn một phiên bản quá khứ của chính mình đi tiếp một cách nhẹ nhàng.`,
        en: `What makes Past Lives unforgettable is its tenderness toward all three characters. Nobody is cruel or careless; time and geography simply sculpt two lives along separate arcs.

## The final walk
The closing silent wait on the Brooklyn curb reminds us that growing up sometimes means walking an older version of yourself to the door with grace.`
      }
    },
    {
      id: "note-learning-in-public",
      section: "perspective",
      type: "note",
      theme: "ink",
      featured: false,
      date: "2026-10-12",
      tags: ["học tập", "chia sẻ"],
      meta: {
        vi: "Ghi chú #38",
        en: "Note #38"
      },
      externalUrl: "",
      imageUrl: "",
      title: {
        vi: "Đừng đợi trở thành chuyên gia rồi mới chia sẻ góc nhìn",
        en: "Don't wait until you feel like an expert to share your notes"
      },
      excerpt: {
        vi: "Góc nhìn của người đang trên đường học thường hữu ích hơn bạn nghĩ, vì bạn vẫn nhớ chính xác chỗ nào dễ vấp ngã nhất.",
        en: "A learner's perspective is often more helpful than an expert's, because you still vividly remember where the confusing turns were."
      },
      body: {
        vi: `Người đi trước 10 bước đôi khi đã quên mất cảm giác lúng túng của bước đầu tiên. Người đi trước 2 bước thì nhớ rất rõ.

Hãy chia sẻ điều bạn vừa vỡ lẽ tuần này — dù nhỏ, nó luôn có thể trở thành tấm bản đồ kịp lúc cho một ai đó phía sau.`,
        en: `Someone ten miles ahead has often forgotten what the first steep hill felt like. Someone two miles ahead remembers every pebble.

Share what clicked for you this week — even a modest note can be the exact map someone else needed today.`
      }
    },

    /* ======================================================================
       02. DỰ ÁN CÁ NHÂN & CHUYÊN MÔN (PROJECTS)
       ====================================================================== */
    {
      id: "project-dau-chu-ban-sung",
      section: "project",
      type: "personal",
      theme: "paper",
      featured: false,
      date: "2026-12-20",
      tags: ["báo chí", "Nôm Dao", "văn hóa"],
      meta: {
        vi: "Cá nhân · Web báo chí & di sản chữ Nôm Dao",
        en: "Personal · Heritage Journalism Web"
      },
      externalUrl: "https://chu-nom-ban-sung.vercel.app/",
      imageUrl: "",
      title: {
        vi: "Dấu Chữ Bản Súng — Chuyên trang báo chí về di sản chữ Nôm Dao",
        en: "Dau Chu Ban Sung — Nom Dao Heritage Script Feature"
      },
      excerpt: {
        vi: "Web báo chí đa phương tiện kể câu chuyện bảo tồn chữ Nôm Dao tại Bản Súng — kết hợp bài viết, tư liệu hình ảnh và trải nghiệm đọc chuyên đề.",
        en: "A multimedia journalism feature documenting the preservation of the Nom Dao script in Ban Sung, combining narrative reporting and visual archives."
      },
      body: {
        vi: `Chuyên trang báo chí số giới thiệu và lưu giữ giá trị văn hóa của chữ Nôm Dao ở Bản Súng.

## Tác dụng & Nội dung chính
- Truyền tải câu chuyện gìn giữ chữ viết truyền thống qua bố cục báo chí hiện đại, dễ đọc.
- Trình bày trực quan các tư liệu chữ viết, nhân vật và bối cảnh văn hóa địa phương.`,
        en: `A digital journalism feature dedicated to preserving the cultural heritage of the Nom Dao script in Ban Sung.

## Purpose & Content
- Presents traditional script preservation stories in a clean, editorial web format.
- Showcases cultural context, local voices, and archival visual documentation.`
      }
    },
    {
      id: "project-phu-lam-store",
      section: "project",
      type: "professional",
      theme: "cobalt",
      featured: false,
      date: "2026-12-18",
      tags: ["e-commerce", "smart home", "điện dân dụng"],
      meta: {
        vi: "Chuyên môn · Web bán hàng thiết bị điện & Smart Home",
        en: "Professional · Electrical & Smart Home Storefront"
      },
      externalUrl: "https://webshopgiadung.vercel.app/",
      imageUrl: "",
      title: {
        vi: "Phú Lâm Store — Thiết bị điện dân dụng & Smart Home chính hãng",
        en: "Phu Lam Store — Electrical Equipment & Smart Home Shop"
      },
      excerpt: {
        vi: "Website giới thiệu và bán các sản phẩm điện dân dụng, thiết bị nhà thông minh với danh mục rõ ràng giúp khách hàng tra cứu và chọn mua nhanh.",
        en: "An online storefront for genuine electrical gear and smart home devices with structured categories for fast product discovery."
      },
      body: {
        vi: `Trang web thương mại điện tử phục vụ trưng bày và mua sắm thiết bị điện dân dụng cùng giải pháp Smart Home.

## Tác dụng & Nội dung chính
- Phân loại danh mục sản phẩm điện dân dụng và thiết bị nhà thông minh trực quan.
- Giúp khách hàng dễ dàng xem thông số, tìm kiếm sản phẩm và liên hệ đặt mua nhanh.`,
        en: `An e-commerce storefront showcasing electrical supplies and Smart Home hardware.

## Purpose & Content
- Organizes electrical and smart home products into clear, browsable categories.
- Lets customers inspect specs, search items, and place inquiries smoothly.`
      }
    },
    {
      id: "project-pump-hub-workout",
      section: "project",
      type: "personal",
      theme: "volt",
      featured: false,
      date: "2026-12-15",
      tags: ["fitness", "PWA", "workout at home"],
      meta: {
        vi: "Cá nhân · Ứng dụng tập luyện tại nhà (PWA)",
        en: "Personal · Home Workout Web App (PWA)"
      },
      externalUrl: "https://home-workout-pwa-nrp2.vercel.app/",
      imageUrl: "",
      title: {
        vi: "PUMP HUB | OWN YOUR OWN STRENGTH — App tập luyện tại nhà",
        en: "PUMP HUB | OWN YOUR OWN STRENGTH — Home Workout PWA"
      },
      excerpt: {
        vi: "Ứng dụng web (PWA) hỗ trợ tự tập luyện sức mạnh tại nhà không cần phòng gym — chọn bài tập, theo dõi hiệp tập và duy trì thói quen mỗi ngày.",
        en: "A Progressive Web App for bodyweight and home strength training — browse exercises, track sets, and stay consistent without a gym."
      },
      body: {
        vi: `Ứng dụng tập thể dục tại nhà gọn nhẹ, có thể mở ngay trên trình duyệt hoặc cài ra màn hình chính điện thoại như app.

## Tác dụng & Nội dung chính
- Cung cấp bài tập và lộ trình rèn sức mạnh phù hợp để tự tập ngay tại nhà.
- Hỗ trợ theo dõi buổi tập, thời gian nghỉ và giữ nhịp kỷ luật hàng ngày.`,
        en: `A lightweight Progressive Web App built for training directly at home from any browser or mobile home screen.

## Purpose & Content
- Curated strength routines and movements designed for home spaces.
- Built-in session tracking and timers to support daily consistency.`
      }
    },
    {
      id: "project-pro-sentinel-architecture",
      section: "project",
      type: "professional",
      theme: "cobalt",
      featured: true,
      date: "2026-11-22",
      tags: ["chuyên môn", "hệ thống", "backend"],
      meta: {
        vi: "Chuyên môn · Thiết kế & Giám sát hệ thống",
        en: "Professional · System Design & Monitoring"
      },
      externalUrl: "https://github.com",
      imageUrl: "",
      title: {
        vi: "Hệ thống giám sát & cảnh báo dịch vụ thời gian thực (Realtime Service Monitor)",
        en: "Realtime Service Health & Alerting Architecture"
      },
      excerpt: {
        vi: "Thiết kế luồng thu thập trạng thái dịch vụ, phát hiện độ trễ bất thường và bảng điều khiển trực quan giúp vận hành xử lý sự cố sớm.",
        en: "Designed a low-overhead service telemetry collector, anomaly latency detector, and operations dashboard for faster incident response."
      },
      body: {
        vi: `Dự án tập trung giải quyết bài toán theo dõi sức khỏe nhiều endpoint nội bộ mà không làm nặng hệ thống.

## Tóm gọn tác dụng: 
- Thiết kế hàng đợi kiểm tra bất đồng bộ với ngưỡng cảnh báo linh hoạt theo từng dịch vụ.
- Giảm độ trễ phát hiện lỗi xuống dưới 15 giây với nhật ký sự cố dễ truy vết.
- Tách bạch hoàn toàn tầng thu thập dữ liệu và giao diện trực quan hóa.`,
        en: `Built to monitor distributed internal endpoints with minimal runtime overhead.

## What it does
- Asynchronous health-probe scheduler with per-service threshold policies.
- Sub-15s incident detection latency with structured diagnostic logs.
- Clean separation between ingestion workers and the live status dashboard.`
      }
    },

    {
      id: "project-exp-voice-f0-lab",
      section: "project",
      type: "experiment",
      theme: "volt",
      featured: false,
      date: "2026-10-25",
      tags: ["thử nghiệm", "âm thanh", "AI"],
      meta: {
        vi: "Thử nghiệm · Phân tích âm thanh & F0",
        en: "Experiment · Audio & F0 Pitch Lab"
      },
      externalUrl: "https://github.com",
      imageUrl: "",
      title: {
        vi: "Thử nghiệm phân tích cao độ F0 trong nhận diện giọng nói tiếng Việt",
        en: "F0 Pitch Contour Experiment for Speaker Verification"
      },
      excerpt: {
        vi: "Khảo sát cách đường cong tần số cơ bản (F0) mang dấu ấn đặc trưng của từng người nói, đặc biệt trong ngữ điệu thanh điệu tiếng Việt.",
        en: "Exploring how fundamental frequency (F0) contours capture individual speaker traits across tonal speech patterns."
      },
      body: {
        vi: `Một thử nghiệm nhỏ kết hợp xử lý tín hiệu số với trực quan hóa phổ âm thanh để quan sát sự ổn định của F0 giữa các lần nói khác nhau.

- Thử nghiệm trích xuất đặc trưng trên các đoạn ghi âm ngắn 3–5 giây.
- So sánh độ nhạy với tạp âm nền và tốc độ nói thay đổi.`,
        en: `A focused experiment combining DSP feature extraction with spectrogram visualization to study F0 stability across utterances.

- Evaluated short 3–5 second speech segments.
- Benchmarked sensitivity against background noise and speaking rate shifts.`
      }
    }
  ]
};
