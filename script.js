// بيانات التطبيق
const appData = {
    startDate: new Date(2025, 5, 10, 0, 1, 0), // 10 حزيران 2025 الساعة 00:01
    birthdayMessage: "كل عام وأنتِ أغلى ما في حياتي. أتمنى لك عيد ميلاد سعيداً مليئاً بالفرح والحب. شكراً لأنك جزء من حياتي.",
    media: [],
    notes: [],
    voiceNotes: [],
    music: [],
    timeline: [],
    secrets: [],
    reasons: [],
    wishes: [],
    currentSecretId: null
};

// إعدادات Cloudinary - تم التحديث بـ Cloud Name الخاص بك
const CLOUDINARY_CONFIG = {
    cloudName: 'dmgxe41cl', // تم تحديثه باسمك
    uploadPreset: 'soulmates_upload' // تأكد أن هذا هو اسم ال preset الذي أنشأته
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من كلمة المرور الرئيسية
    document.getElementById('password-submit').addEventListener('click', checkPassword);
    document.getElementById('password-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });

    // تحميل البيانات من التخزين المحلي
    loadData();

    // تهيئة القائمة
    initMenu();

    // تهيئة العداد
    initCounter();

    // تهيئة نماذج الإضافة
    initForms();

    // تهيئة النماذج المنبثقة
    initModals();

    // عرض البيانات
    renderData();
});

// التحقق من كلمة المرور الرئيسية
function checkPassword() {
    const password = document.getElementById('password-input').value;
    const errorElement = document.getElementById('password-error');
    
    if (password === "بونزول") {
        document.getElementById('password-screen').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
    } else {
        errorElement.style.display = 'block';
        document.getElementById('password-input').value = '';
    }
}

// تحميل البيانات من التخزين المحلي
function loadData() {
    const savedData = localStorage.getItem('soulmatesData');
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        Object.assign(appData, parsedData);
    }
}

// حفظ البيانات في التخزين المحلي
function saveData() {
    localStorage.setItem('soulmatesData', JSON.stringify(appData));
}

// تهيئة القائمة
function initMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    menuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            
            // إخفاء جميع الصفحات
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // إظهار الصفحة المحددة
            document.getElementById(pageId).classList.add('active');
            
            // إغلاق القائمة
            navMenu.classList.remove('active');
        });
    });
}

// تهيئة العداد
function initCounter() {
    function updateCounter() {
        const now = new Date();
        const startDate = new Date(2025, 5, 10, 0, 1, 0); // 10 حزيران 2025
        const diff = now - startDate;
        
        // إذا كان الفرق سالب (تاريخ مستقبلي)
        if (diff < 0) {
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }
    
    updateCounter();
    setInterval(updateCounter, 1000);
}

// تهيئة النماذج المنبثقة
function initModals() {
    // نموذج كلمة المرور للرسائل السرية
    const secretModal = document.getElementById('secret-modal');
    const secretPasswordSubmit = document.getElementById('secret-password-submit');
    const secretPasswordCancel = document.getElementById('secret-password-cancel');
    
    secretPasswordSubmit.addEventListener('click', function() {
        const password = document.getElementById('secret-password-input').value;
        const errorElement = document.getElementById('secret-password-error');
        
        if (password === "you love me more") {
            secretModal.classList.remove('active');
            document.getElementById('secret-password-input').value = '';
            errorElement.textContent = '';
            
            // فتح الرسالة السرية
            if (appData.currentSecretId) {
                const secret = appData.secrets.find(s => s.id === appData.currentSecretId);
                if (secret) {
                    secret.unlocked = true;
                    saveData();
                    renderSecrets();
                }
                appData.currentSecretId = null;
            }
        } else {
            errorElement.textContent = 'كلمة المرور غير صحيحة';
        }
    });
    
    secretPasswordCancel.addEventListener('click', function() {
        secretModal.classList.remove('active');
        document.getElementById('secret-password-input').value = '';
        document.getElementById('secret-password-error').textContent = '';
        appData.currentSecretId = null;
    });
    
    // نموذج عرض الصورة
    const imageModal = document.getElementById('image-modal');
    const closeBtn = document.querySelector('.close-btn');
    
    closeBtn.addEventListener('click', function() {
        imageModal.classList.remove('active');
    });
    
    imageModal.addEventListener('click', function(e) {
        if (e.target === imageModal) {
            imageModal.classList.remove('active');
        }
    });
}

// تهيئة نماذج الإضافة
function initForms() {
    // تعديل رسالة عيد الميلاد
    document.getElementById('edit-birthday').addEventListener('click', function() {
        const currentText = document.getElementById('birthday-text').textContent;
        const newText = prompt('عدل رسالة عيد الميلاد:', currentText);
        if (newText !== null) {
            document.getElementById('birthday-text').textContent = newText;
            appData.birthdayMessage = newText;
            saveData();
        }
    });

    // إضافة وسائط
    document.getElementById('add-media').addEventListener('click', function() {
        const title = document.getElementById('media-title').value;
        const description = document.getElementById('media-description').value;
        const fileInput = document.getElementById('media-file');
        const file = fileInput.files[0];
        
        if (!file) {
            alert('يرجى اختيار ملف أولاً');
            return;
        }
        
        if (!title) {
            alert('يرجى إدخال عنوان للملف');
            return;
        }
        
        // تحديد نوع الملف
        let type = 'file';
        if (file.type.startsWith('image/')) type = 'image';
        else if (file.type.startsWith('video/')) type = 'video';
        else if (file.type.startsWith('audio/')) type = 'audio';
        
        // رفع الملف إلى Cloudinary
        uploadToCloudinary(file, title, description, type);
    });

    // إضافة ملاحظة
    document.getElementById('add-note').addEventListener('click', function() {
        const title = document.getElementById('note-title').value;
        const content = document.getElementById('note-content').value;
        const date = document.getElementById('note-date').value || new Date().toISOString().split('T')[0];
        
        if (title && content) {
            const newNote = {
                id: Date.now(),
                title,
                content,
                date,
                createdAt: new Date().toISOString()
            };
            
            appData.notes.push(newNote);
            saveData();
            renderNotes();
            
            // إعادة تعيين النموذج
            document.getElementById('note-title').value = '';
            document.getElementById('note-content').value = '';
            document.getElementById('note-date').value = '';
        } else {
            alert('يرجى ملء الحقول المطلوبة');
        }
    });

    // إضافة تسجيل صوتي
    document.getElementById('add-voice').addEventListener('click', function() {
        const title = document.getElementById('voice-title').value;
        const fileInput = document.getElementById('voice-file');
        const description = document.getElementById('voice-description').value;
        const file = fileInput.files[0];
        
        if (!file) {
            alert('يرجى اختيار ملف صوتي أولاً');
            return;
        }
        
        if (!title) {
            alert('يرجى إدخال عنوان للتسجيل');
            return;
        }
        
        // رفع الملف إلى Cloudinary
        uploadToCloudinary(file, title, description, 'audio');
    });

    // إضافة أغنية
    document.getElementById('add-music').addEventListener('click', function() {
        const title = document.getElementById('music-title').value;
        const artist = document.getElementById('music-artist').value;
        const fileInput = document.getElementById('music-file');
        const memory = document.getElementById('music-memory').value;
        const file = fileInput.files[0];
        
        if (!file) {
            alert('يرجى اختيار ملف أغنية أولاً');
            return;
        }
        
        if (!title || !artist) {
            alert('يرجى إدخال عنوان الأغنية واسم الفنان');
            return;
        }
        
        // رفع الملف إلى Cloudinary
        uploadToCloudinary(file, title, `${artist} - ${memory}`, 'audio');
    });

    // إضافة لحظة للخط الزمني
    document.getElementById('add-timeline').addEventListener('click', function() {
        const date = document.getElementById('timeline-date').value;
        const title = document.getElementById('timeline-title').value;
        const description = document.getElementById('timeline-description').value;
        
        if (date && title) {
            const newTimeline = {
                id: Date.now(),
                date,
                title,
                description,
                createdAt: new Date().toISOString()
            };
            
            appData.timeline.push(newTimeline);
            saveData();
            renderTimeline();
            
            // إعادة تعيين النموذج
            document.getElementById('timeline-date').value = '';
            document.getElementById('timeline-title').value = '';
            document.getElementById('timeline-description').value = '';
        } else {
            alert('يرجى ملء الحقول المطلوبة');
        }
    });

    // إضافة رسالة سرية
    document.getElementById('add-secret').addEventListener('click', function() {
        const title = document.getElementById('secret-title').value;
        const content = document.getElementById('secret-content').value;
        
        if (title && content) {
            const newSecret = {
                id: Date.now(),
                title,
                content,
                unlocked: false,
                createdAt: new Date().toISOString()
            };
            
            appData.secrets.push(newSecret);
            saveData();
            renderSecrets();
            
            // إعادة تعيين النموذج
            document.getElementById('secret-title').value = '';
            document.getElementById('secret-content').value = '';
        } else {
            alert('يرجى ملء الحقول المطلوبة');
        }
    });

    // إضافة سبب
    document.getElementById('add-reason').addEventListener('click', function() {
        const content = document.getElementById('reason-content').value;
        
        if (content) {
            const newReason = {
                id: Date.now(),
                content,
                createdAt: new Date().toISOString()
            };
            
            appData.reasons.push(newReason);
            saveData();
            renderReasons();
            
            // إعادة تعيين النموذج
            document.getElementById('reason-content').value = '';
        } else {
            alert('يرجى ملء الحقل المطلوب');
        }
    });

    // إضافة أمنية
    document.getElementById('add-wish').addEventListener('click', function() {
        const title = document.getElementById('wish-title').value;
        const description = document.getElementById('wish-description').value;
        const priority = document.getElementById('wish-priority').value;
        
        if (title && description) {
            const newWish = {
                id: Date.now(),
                title,
                description,
                priority,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            appData.wishes.push(newWish);
            saveData();
            renderWishes();
            
            // إعادة تعيين النموذج
            document.getElementById('wish-title').value = '';
            document.getElementById('wish-description').value = '';
        } else {
            alert('يرجى ملء الحقول المطلوبة');
        }
    });
}

// دالة رفع الملف إلى Cloudinary
function uploadToCloudinary(file, title, description, type) {
    const uploadModal = document.getElementById('upload-modal');
    const progressBar = document.querySelector('.progress');
    const uploadStatus = document.getElementById('upload-status');
    
    // إظهار نافذة التقدم
    uploadModal.classList.add('active');
    progressBar.style.width = '0%';
    uploadStatus.textContent = 'جاري بدء الرفع...';
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
    formData.append('cloud_name', CLOUDINARY_CONFIG.cloudName);
    
    const xhr = new XMLHttpRequest();
    
    xhr.upload.addEventListener('progress', function(e) {
        if (e.lengthComputable) {
            const percentComplete = (e.loaded / e.total) * 100;
            progressBar.style.width = percentComplete + '%';
            uploadStatus.textContent = `جاري الرفع... ${Math.round(percentComplete)}%`;
        }
    });
    
    xhr.addEventListener('load', function() {
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            
            // حفظ المعلومات في الموقع
            const newMedia = {
                id: Date.now(),
                type: type,
                url: response.secure_url,
                title: title,
                description: description,
                date: new Date().toISOString(),
                publicId: response.public_id
            };
            
            // إضافة للقسم المناسب
            if (type === 'audio') {
                // تحديد إذا كان تسجيل صوتي أو أغنية
                if (document.getElementById('voice-title').value === title) {
                    appData.voiceNotes.push(newMedia);
                    saveData();
                    renderVoiceNotes();
                } else {
                    appData.music.push(newMedia);
                    saveData();
                    renderMusic();
                }
            } else {
                appData.media.push(newMedia);
                saveData();
                renderMedia();
            }
            
            uploadStatus.textContent = '✅ تم الرفع بنجاح!';
            setTimeout(() => {
                uploadModal.classList.remove('active');
                // إعادة تعيين النماذج
                document.querySelectorAll('input[type="file"]').forEach(input => input.value = '');
                document.querySelectorAll('input[type="text"]').forEach(input => input.value = '');
                document.querySelectorAll('textarea').forEach(textarea => textarea.value = '');
            }, 1000);
            
        } else {
            uploadStatus.textContent = '❌ فشل الرفع، حاول مرة أخرى';
            setTimeout(() => {
                uploadModal.classList.remove('active');
            }, 2000);
        }
    });
    
    xhr.addEventListener('error', function() {
        uploadStatus.textContent = '❌ خطأ في الاتصال';
        setTimeout(() => {
            uploadModal.classList.remove('active');
        }, 2000);
    });
    
    // إرسال الملف
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/upload`);
    xhr.send(formData);
    
    // إلغاء الرفع
    document.getElementById('upload-cancel').onclick = function() {
        xhr.abort();
        uploadModal.classList.remove('active');
    };
}

// عرض البيانات
function renderData() {
    document.getElementById('birthday-text').textContent = appData.birthdayMessage;
    renderMedia();
    renderNotes();
    renderVoiceNotes();
    renderMusic();
    renderTimeline();
    renderSecrets();
    renderReasons();
    renderWishes();
}

// عرض الوسائط
function renderMedia() {
    const container = document.getElementById('media-container');
    container.innerHTML = '';
    
    if (appData.media.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #888;">لا توجد وسائط مضافة بعد</p>';
        return;
    }
    
    appData.media.forEach(media => {
        const mediaElement = document.createElement('div');
        mediaElement.className = 'media-item';
        
        let mediaContent = '';
        if (media.type === 'image') {
            mediaContent = `<img src="${media.url}" alt="${media.title}" loading="lazy">`;
        } else if (media.type === 'video') {
            mediaContent = `<video controls><source src="${media.url}" type="video/mp4">متصفحك لا يدعم تشغيل الفيديو</video>`;
        }
        
        mediaElement.innerHTML = `
            ${mediaContent}
            <div class="media-caption">
                <div class="media-title">${media.title}</div>
                ${media.description ? `<div class="media-description">${media.description}</div>` : ''}
            </div>
            <div class="item-actions">
                <button class="delete-btn" data-id="${media.id}">حذف</button>
            </div>
        `;
        
        container.appendChild(mediaElement);
        
        // إضافة حدث الحذف
        mediaElement.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.getAttribute('data-id'));
            if (confirm('هل أنت متأكد من حذف هذه الوسائط؟')) {
                const mediaItem = appData.media.find(item => item.id === id);
                if (mediaItem && mediaItem.publicId) {
                    // حذف الملف من Cloudinary أيضاً
                    deleteFromCloudinary(mediaItem.publicId);
                }
                appData.media = appData.media.filter(item => item.id !== id);
                saveData();
                renderMedia();
            }
        });
        
        // تأثير التكبير للصور
        if (media.type === 'image') {
            mediaElement.addEventListener('click', function() {
                document.getElementById('modal-image').src = media.url;
                document.getElementById('modal-title').textContent = media.title;
                document.getElementById('modal-description').textContent = media.description || '';
                document.getElementById('image-modal').classList.add('active');
            });
        }
    });
}

// عرض الملاحظات
function renderNotes() {
    const container = document.getElementById('notes-container');
    container.innerHTML = '';
    
    if (appData.notes.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #888;">لا توجد ملاحظات مضافة بعد</p>';
        return;
    }
    
    // ترتيب الملاحظات من الأحدث إلى الأقدم
    const sortedNotes = [...appData.notes].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    sortedNotes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.className = 'note-card';
        noteElement.innerHTML = `
            <div class="note-date">${formatDate(note.date)}</div>
            <div class="item-title">${note.title}</div>
            <div class="item-description">${note.content}</div>
            <div class="item-actions">
                <button class="delete-btn" data-id="${note.id}">حذف</button>
            </div>
        `;
        
        container.appendChild(noteElement);
        
        // إضافة حدث الحذف
        noteElement.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.getAttribute('data-id'));
            if (confirm('هل أنت متأكد من حذف هذه الملاحظة؟')) {
                appData.notes = appData.notes.filter(item => item.id !== id);
                saveData();
                renderNotes();
            }
        });
        
        // تأثير فتح الظرف
        noteElement.addEventListener('click', function() {
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
}

// عرض التسجيلات الصوتية
function renderVoiceNotes() {
    const container = document.getElementById('voice-container');
    container.innerHTML = '';
    
    if (appData.voiceNotes.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #888;">لا توجد تسجيلات صوتية مضافة بعد</p>';
        return;
    }
    
    appData.voiceNotes.forEach(voice => {
        const voiceElement = document.createElement('div');
        voiceElement.className = 'audio-item';
        voiceElement.innerHTML = `
            <div class="item-title">${voice.title}</div>
            <div class="item-description">${voice.description || ''}</div>
            <audio controls class="audio-player">
                <source src="${voice.url}" type="audio/mpeg">
                متصفحك لا يدعم تشغيل التسجيلات الصوتية
            </audio>
            <div class="item-date">${formatDate(voice.date)}</div>
            <div class="item-actions">
                <button class="delete-btn" data-id="${voice.id}">حذف</button>
            </div>
        `;
        
        container.appendChild(voiceElement);
        
        // إضافة حدث الحذف
        voiceElement.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.getAttribute('data-id'));
            if (confirm('هل أنت متأكد من حذف هذا التسجيل الصوتي؟')) {
                const voiceItem = appData.voiceNotes.find(item => item.id === id);
                if (voiceItem && voiceItem.publicId) {
                    deleteFromCloudinary(voiceItem.publicId);
                }
                appData.voiceNotes = appData.voiceNotes.filter(item => item.id !== id);
                saveData();
                renderVoiceNotes();
            }
        });
    });
}

// عرض الموسيقى
function renderMusic() {
    const container = document.getElementById('music-container');
    container.innerHTML = '';
    
    if (appData.music.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #888;">لا توجد أغاني مضافة بعد</p>';
        return;
    }
    
    appData.music.forEach(music => {
        const musicElement = document.createElement('div');
        musicElement.className = 'audio-item';
        musicElement.innerHTML = `
            <div class="item-title">${music.title}</div>
            <div class="item-description">${music.description || ''}</div>
            <audio controls class="audio-player">
                <source src="${music.url}" type="audio/mpeg">
                متصفحك لا يدعم تشغيل الملفات الصوتية
            </audio>
            <div class="item-date">${formatDate(music.date)}</div>
            <div class="item-actions">
                <button class="delete-btn" data-id="${music.id}">حذف</button>
            </div>
        `;
        
        container.appendChild(musicElement);
        
        // إضافة حدث الحذف
        musicElement.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.getAttribute('data-id'));
            if (confirm('هل أنت متأكد من حذف هذه الأغنية؟')) {
                const musicItem = appData.music.find(item => item.id === id);
                if (musicItem && musicItem.publicId) {
                    deleteFromCloudinary(musicItem.publicId);
                }
                appData.music = appData.music.filter(item => item.id !== id);
                saveData();
                renderMusic();
            }
        });
    });
}

// عرض الخط الزمني
function renderTimeline() {
    const container = document.getElementById('timeline-container');
    container.innerHTML = '';
    
    if (appData.timeline.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px; color: #888;">لا توجد لحظات مضافة بعد</p>';
        return;
    }
    
    // ترتيب اللحظات من الأقدم إلى الأحدث
    const sortedTimeline = [...appData.timeline].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    sortedTimeline.forEach((item, index) => {
        const timelineElement = document.createElement('div');
        timelineElement.className = 'timeline-item';
        timelineElement.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <div class="timeline-date">${formatDate(item.date)}</div>
                <div class="timeline-title">${item.title}</div>
                <div class="item-description">${item.description}</div>
                <div class="item-actions">
                    <button class="delete-btn" data-id="${item.id}">حذف</button>
                </div>
            </div>
        `;
        
        container.appendChild(timelineElement);
        
        // إضافة حدث الحذف
        timelineElement.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.getAttribute('data-id'));
            if (confirm('هل أنت متأكد من حذف هذه اللحظة؟')) {
                appData.timeline = appData.timeline.filter(item => item.id !== id);
                saveData();
                renderTimeline();
            }
        });
    });
}

// عرض الرسائل السرية
function renderSecrets() {
    const container = document.getElementById('secrets-container');
    container.innerHTML = '';
    
    if (appData.secrets.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #888;">لا توجد رسائل سرية مضافة بعد</p>';
        return;
    }
    
    appData.secrets.forEach(secret => {
        let secretElement;
        
        if (secret.unlocked) {
            secretElement = document.createElement('div');
            secretElement.className = 'secret-message';
            secretElement.innerHTML = `
                <div class="secret-title">${secret.title}</div>
                <div class="secret-content">${secret.content}</div>
                <div class="item-actions">
                    <button class="delete-btn" data-id="${secret.id}">حذف</button>
                </div>
            `;
        } else {
            secretElement = document.createElement('div');
            secretElement.className = 'locked-message';
            secretElement.innerHTML = `
                <div class="lock-icon">🔒</div>
                <p>رسالة سرية مقفولة</p>
                <button class="edit-btn unlock-btn" data-id="${secret.id}">فتح الرسالة</button>
            `;
        }
        
        container.appendChild(secretElement);
        
        if (!secret.unlocked) {
            // إضافة حدث فتح الرسالة
            secretElement.querySelector('.unlock-btn').addEventListener('click', function(e) {
                e.stopPropagation();
                const id = parseInt(this.getAttribute('data-id'));
                appData.currentSecretId = id;
                document.getElementById('secret-modal').classList.add('active');
            });
        } else {
            // إضافة حدث الحذف للرسائل المفتوحة
            secretElement.querySelector('.delete-btn').addEventListener('click', function(e) {
                e.stopPropagation();
                const id = parseInt(this.getAttribute('data-id'));
                if (confirm('هل أنت متأكد من حذف هذه الرسالة السرية؟')) {
                    appData.secrets = appData.secrets.filter(item => item.id !== id);
                    saveData();
                    renderSecrets();
                }
            });
        }
    });
}

// عرض الأسباب
function renderReasons() {
    const container = document.getElementById('reasons-container');
    container.innerHTML = '';
    
    if (appData.reasons.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #888;">لا توجد أسباب مضافة بعد</p>';
        return;
    }
    
    appData.reasons.forEach(reason => {
        const reasonElement = document.createElement('div');
        reasonElement.className = 'item-card';
        reasonElement.innerHTML = `
            <div class="item-content">
                <div class="item-description">${reason.content}</div>
                <div class="item-actions">
                    <button class="delete-btn" data-id="${reason.id}">حذف</button>
                </div>
            </div>
        `;
        
        container.appendChild(reasonElement);
        
        // إضافة حدث الحذف
        reasonElement.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.getAttribute('data-id'));
            if (confirm('هل أنت متأكد من حذف هذا السبب؟')) {
                appData.reasons = appData.reasons.filter(item => item.id !== id);
                saveData();
                renderReasons();
            }
        });
    });
}

// عرض الأمنيات
function renderWishes() {
    const container = document.getElementById('wishes-container');
    container.innerHTML = '';
    
    if (appData.wishes.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; color: #888;">لا توجد أمنيات مضافة بعد</p>';
        return;
    }
    
    appData.wishes.forEach(wish => {
        const priorityColors = {
            high: '#ff6b6b',
            medium: '#ffa726',
            low: '#66bb6a'
        };
        
        const wishElement = document.createElement('div');
        wishElement.className = 'item-card';
        wishElement.style.borderLeft = `5px solid ${priorityColors[wish.priority]}`;
        wishElement.innerHTML = `
            <div class="item-content">
                <div class="item-title">${wish.title}</div>
                <div class="item-description">${wish.description}</div>
                <div class="item-date" style="color: ${priorityColors[wish.priority]}">أولوية: ${getPriorityText(wish.priority)}</div>
                <div class="item-actions">
                    <button class="delete-btn" data-id="${wish.id}">حذف</button>
                </div>
            </div>
        `;
        
        container.appendChild(wishElement);
        
        // إضافة حدث الحذف
        wishElement.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            const id = parseInt(this.getAttribute('data-id'));
            if (confirm('هل أنت متأكد من حذف هذه الأمنية؟')) {
                appData.wishes = appData.wishes.filter(item => item.id !== id);
                saveData();
                renderWishes();
            }
        });
    });
}

// دالة حذف الملف من Cloudinary
function deleteFromCloudinary(publicId) {
    const formData = new FormData();
    formData.append('public_id', publicId);
    formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
    formData.append('cloud_name', CLOUDINARY_CONFIG.cloudName);
    
    fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/delete_by_token`, {
        method: 'POST',
        body: formData
    }).catch(error => {
        console.log('Error deleting from Cloudinary:', error);
    });
}

// دوال مساعدة
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getPriorityText(priority) {
    const priorities = {
        high: 'عالية',
        medium: 'متوسطة',
        low: 'منخفضة'
    };
    return priorities[priority] || priority;
}