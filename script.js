document.addEventListener('DOMContentLoaded', () => {
    // --- DATA STORE ---
    const facilityData = {
        'large-hall': {
            title: '大ホール',
            img: 'image/large-hall.jpg',
            desc: '面積540㎡、収容人数1,292席。オーケストラピットも備えた本格的なホールです。コンサート、演劇、式典など、大規模なイベントにご利用いただけます。',
            fees: [
                { category: '平日', morning: '80,000円', afternoon: '120,000円', evening: '150,000円' },
                { category: '土日祝', morning: '100,000円', afternoon: '150,000円', evening: '180,000円' },
            ]
        },
        'small-hall': {
            title: '小ホール',
            img: 'image/small-hall.jpg',
            desc: '面積220㎡、収容人数390席。コンサートから講演会、発表会まで、多目的にご利用いただけるホールです。',
            fees: [
                { category: '平日', morning: '30,000円', afternoon: '45,000円', evening: '60,000円' },
                { category: '土日祝', morning: '40,000円', afternoon: '60,000円', evening: '75,000円' },
            ]
        },
        'exhibition-room': {
            title: '展示室',
            img: 'image/exhibition-room.jpg',
            desc: '面積233㎡。絵画、写真、書道、彫刻など、さまざまなアート作品の展示にご利用いただけるスペースです。',
            fees: [
                { category: '全面利用', morning: '15,000円', afternoon: '20,000円', evening: '25,000円' },
            ]
        },
        'large-conference-room': {
            title: '大会議室',
            img: 'image/conference-room.jpg',
            desc: '面積185.31㎡、収容人数146人。大人数での会議やセミナーに最適です。',
            fees: [
                { category: '平日', morning: '10,000円', afternoon: '15,000円', evening: '20,000円' },
                { category: '土日祝', morning: '12,000円', afternoon: '18,000円', evening: '24,000円' },
            ]
        },
        'medium-conference-room': {
            title: '中会議室',
            img: 'image/conference-room.jpg',
            desc: '面積102.95㎡、収容人数74人。中規模の会議や研修にご利用いただけます。',
            fees: [
                { category: '平日', morning: '6,000円', afternoon: '9,000円', evening: '12,000円' },
                { category: '土日祝', morning: '7,200円', afternoon: '10,800円', evening: '14,400円' },
            ]
        },
        'small-conference-room': {
            title: '小会議室',
            img: 'image/conference-room.jpg',
            desc: '面積51.48㎡、収容人数22人。少人数のミーティングに最適です。',
            fees: [
                { category: '平日', morning: '3,000円', afternoon: '4,500円', evening: '6,000円' },
                { category: '土日祝', morning: '3,600円', afternoon: '5,400円', evening: '7,200円' },
            ]
        },
        'av-room': {
            title: '視聴覚室',
            img: 'image/exhibition-room.jpg',
            desc: '面積107.35㎡、収容人数45人。映像上映やプレゼンテーションにご利用いただけます。',
            fees: [
                { category: '平日', morning: '8,000円', afternoon: '12,000円', evening: '16,000円' },
                { category: '土日祝', morning: '9,600円', afternoon: '14,400円', evening: '19,200円' },
            ]
        },
        'japanese-room': {
            title: '和室',
            img: 'image/chorus.jpg',
            desc: '面積17.5畳、収容人数15人程度。お茶会や着付け教室など、和の活動にご利用ください。',
            fees: [
                { category: '平日', morning: '2,000円', afternoon: '3,000円', evening: '4,000円' },
                { category: '土日祝', morning: '2,400円', afternoon: '3,600円', evening: '4,800円' },
            ]
        },
        'practice-room-1': {
            title: '練習室1',
            img: 'image/chorus.jpg',
            desc: '面積126.90㎡、収容人数50人程度。合唱や楽器の練習にご利用いただけます。',
            fees: [
                { category: '平日', morning: '9,000円', afternoon: '13,500円', evening: '18,000円' },
                { category: '土日祝', morning: '10,800円', afternoon: '16,200円', evening: '21,600円' },
            ]
        },
        'practice-room-2': {
            title: '練習室2',
            img: 'image/jazz.jpg',
            desc: '面積43.78㎡、収容人数15人程度。個人練習や少人数でのアンサンブルに最適です。',
            fees: [
                { category: '平日', morning: '4,000円', afternoon: '6,000円', evening: '8,000円' },
                { category: '土日祝', morning: '4,800円', afternoon: '7,200円', evening: '9,600円' },
            ]
        }
    };

    const eventData = {
        'event1': {
            title: '市民コーラス発表会',
            img: 'image/chorus.jpg',
            time: '2025年12月10日 開場 13:00 / 開演 13:30',
            desc: '市内のコーラスグループが一堂に会し、日頃の練習の成果を発表します。美しいハーモニーをお楽しみください。',
            ticketUrl: '#'
        },
        'event2': {
            title: 'ジャズピアノコンサート',
            img: 'image/jazz.jpg',
            time: '2025年12月25日 開場 18:00 / 開演 18:30',
            desc: '国内外で活躍するピアニストを招いてのスペシャルコンサート。情熱的な演奏をお届けします。',
            ticketUrl: '#'
        }
    };

    const newsData = {
        news1: {
            date: '2025/10/28',
            title: '【重要】改修工事に伴う全館休館のお知らせ',
            content: '平素より三郷市文化会館をご利用いただき、誠にありがとうございます。この度、施設の長寿命化を図るための大規模改修工事を実施することとなりました。つきましては、以下の期間、全館休館とさせていただきます。

【休館期間】
2026年4月1日～2027年3月31日（予定）

ご利用の皆様には大変ご迷惑をおかけいたしますが、何卒ご理解ご協力のほど、よろしくお願い申し上げます。',
        },
        news2: {
            date: '2025/11/15',
            title: '若手音楽家支援プロジェクトの公募を開始しました',
            content: '三郷市文化会館では、市にゆかりのある若手音楽家の活動を支援するプロジェクトを開始します。リサイタルの開催や活動資金の援助など、様々な形でサポートを行います。詳細は公式サイトの募集要項をご確認ください。皆様のご応募をお待ちしております。'
        },
        news3: {
            date: '2025/11/20',
            title: '2026年度の新規スタッフ採用について',
            content: '三郷市文化会館では、2026年度の新規スタッフ（正職員）を募集いたします。文化芸術の振興に情熱のある方、地域文化の発展に貢献したい方のご応募をお待ちしております。採用情報や応募方法については、ハローワークの求人情報をご確認ください。'
        }
    };

    // --- DOM ELEMENTS ---
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const header = document.querySelector('header');
    const modal = document.getElementById('detail-modal');
    const modalTitle = document.getElementById('modal-title');
    const facilityContainer = document.getElementById('facility-details-container');
    const eventContainer = document.getElementById('event-details-container');
    const newsContainer = document.getElementById('news-details-container');
    const newsListContainer = document.getElementById('news-list-container');
    const eventGrid = document.querySelector('#events .event-grid');

    // --- GENERAL FUNCTIONS ---
    const openModal = () => modal.style.display = 'block';
    const closeModal = () => modal.style.display = 'none';

    // --- RENDER FUNCTIONS ---
    const renderNews = () => {
        if (!newsListContainer) return;
        newsListContainer.innerHTML = '';
        for (const id in newsData) {
            const news = newsData[id];
            const newsItem = document.createElement('div');
            newsItem.className = 'news-item';
            newsItem.dataset.newsid = id;
            newsItem.innerHTML = `
                <span class="news-date">${news.date}</span>
                <span class="news-title">${news.title}</span>
                <span class="details-link">詳細を見る <i class="fas fa-arrow-right"></i></span>
            `;
            newsListContainer.appendChild(newsItem);
        }
    };

    const renderEvents = () => {
        if (!eventGrid) return;
        eventGrid.innerHTML = '';
        for (const id in eventData) {
            const event = eventData[id];
            const eventCard = document.createElement('div');
            eventCard.className = 'event-card';
            eventCard.dataset.eventid = id;
            eventCard.innerHTML = `
                <img src="${event.img}" alt="${event.title}" class="event-card-img">
                <div class="event-card-content">
                    <h3>${event.title}</h3>
                    <p>${event.time}</p>
                    <span class="details-link">詳細を見る <i class="fas fa-arrow-right"></i></span>
                </div>
            `;
            eventGrid.appendChild(eventCard);
        }
    };

    // --- EVENT LISTENERS ---
    // Navigation
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => document.body.classList.toggle('nav-open'));
        navMenu.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') document.body.classList.remove('nav-open');
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });

    // Smooth scrolling
    document.querySelectorAll('.nav-menu a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Modal close actions
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal') || e.target.classList.contains('close-button')) {
                closeModal();
            }
        });
    }

    // --- UNIFIED MODAL & DYNAMIC CONTENT LOGIC ---
    document.body.addEventListener('click', (e) => {
        const facilityCard = e.target.closest('.facility-card');
        const newsItem = e.target.closest('.news-item');
        const eventCard = e.target.closest('.event-card');

        if (facilityCard) {
            const data = facilityData[facilityCard.dataset.room];
            if (!data) return;

            // Hide other containers
            if (eventContainer) eventContainer.style.display = 'none';
            if (newsContainer) newsContainer.style.display = 'none';
            
            // Populate and show facility container
            if (facilityContainer) {
                // Reset tabs to default
                const modalTabsContainer = facilityContainer.querySelector('.modal-tabs');
                if (modalTabsContainer) {
                    const currentActiveTab = modalTabsContainer.querySelector('.active');
                    if(currentActiveTab) currentActiveTab.classList.remove('active');
                    const overviewTab = modalTabsContainer.querySelector('[data-modaltab="overview-tab"]');
                    if(overviewTab) overviewTab.classList.add('active');
                }
                const modalTabContents = facilityContainer.querySelectorAll('.modal-tab-content');
                modalTabContents.forEach(content => content.classList.remove('active'));
                const overviewTabContent = document.getElementById('overview-tab');
                if (overviewTabContent) overviewTabContent.classList.add('active');


                modalTitle.textContent = data.title;
                document.getElementById('modal-facility-img').src = data.img;
                document.getElementById('modal-facility-desc').textContent = data.desc;
                let feesHtml = '<thead><tr><th>区分</th><th>午前</th><th>午後</th><th>夜間</th></tr></thead><tbody>';
                data.fees.forEach(row => {
                    feesHtml += `<tr><td>${row.category}</td><td>${row.morning || '-'}</td><td>${row.afternoon || '-'}</td><td>${row.evening || '-'}</td></tr>`;
                });
                document.getElementById('modal-fees-table').innerHTML = feesHtml + '</tbody>';

                facilityContainer.style.display = 'block';
            }
            openModal();

        } else if (newsItem) {
            const data = newsData[newsItem.dataset.newsid];
            if (!data) return;

            // Hide other containers
            if (facilityContainer) facilityContainer.style.display = 'none';
            if (eventContainer) eventContainer.style.display = 'none';
            
            // Populate and show news container
            if (newsContainer) {
                modalTitle.textContent = data.title;
                document.getElementById('modal-news-content').textContent = data.content;
                newsContainer.style.display = 'block';
            }
            openModal();

        } else if (eventCard) {
            const data = eventData[eventCard.dataset.eventid];
            if (!data) return;
            
            // Hide other containers
            if (facilityContainer) facilityContainer.style.display = 'none';
            if (newsContainer) newsContainer.style.display = 'none';

            // Populate and show event container
            if (eventContainer) {
                modalTitle.textContent = data.title;
                document.getElementById('modal-event-img').src = data.img;
                document.getElementById('modal-event-time').textContent = `開催日時: ${data.time}`;
                document.getElementById('modal-event-desc').textContent = data.desc;
                document.getElementById('modal-event-ticket-link').href = data.ticketUrl;
                eventContainer.style.display = 'block';
            }
            openModal();
        }
    });

    // Modal Tab switching (for facility)
    const modalTabsContainer = document.querySelector('.modal-tabs');
    if (modalTabsContainer) {
        modalTabsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-tab-button')) {
                modalTabsContainer.querySelector('.active').classList.remove('active');
                e.target.classList.add('active');
                document.querySelectorAll('.modal-tab-content').forEach(content => content.classList.remove('active'));
                document.getElementById(e.target.dataset.modaltab).classList.add('active');
            }
        });
    }

    // --- INITIALIZATION ---
    renderNews();
    renderEvents();
});