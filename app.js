(function() {
    const storageKey = 'obsidian-notes-articles';
    const starterArticles = [{
        id: 'attention-economy',
        title: 'Mapping Particle collisions',
        label: 'PSYCHOLOGY / 2026',
        description: 'A brief skimming of the first part of the article from Caltech , "Caltech simulation maps on particle collisions on a quantum computer "',
        image: '',
        imagePosition: '50% 50%'
    }, {
        id: 'deep-sea',
        title: 'A map of the deep sea',
        label: 'OCEANOGRAPHY / 2025',
        description: 'How new imaging tools are changing what we know about the ecosystems that exist beneath the reach of sunlight.',
        image: '',
        imagePosition: '50% 50%'
    }, {
        id: 'long-view',
        title: 'Learning to think in decades',
        label: 'CULTURE / 2026',
        description: 'Notes on patience, compounding, and the unusual clarity that arrives when we stop optimizing for the immediate moment.',
        image: '',
        imagePosition: '50% 50%'
    }];

    function getArticles() {
        try {
            return JSON.parse(localStorage.getItem(storageKey)) || starterArticles;
        } catch (error) {
            return starterArticles;
        }
    }
    function saveArticles(articles) {
        localStorage.setItem(storageKey, JSON.stringify(articles));
    }
    function escapeHtml(value) {
        return String(value).replace(/[&<>'"]/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[char]));
    }

    const grid = document.getElementById('article-grid');
    if (grid) {
        const empty = document.getElementById('empty-state');
        function renderArticles() {
            const articles = getArticles();
            grid.innerHTML = articles.map( (article, index) => `<article class="article-card" data-article-id="${escapeHtml(article.id)}"><a class="article-open-area" href="article.html?id=${encodeURIComponent(article.id)}"><span class="article-open-button">OPEN ARTICLE ↗</span><div class="article-image ${article.image ? '' : 'placeholder-image'}" ${article.image ? `style="background-image:url('${article.image}');background-position:${article.imagePosition || '50% 50%'}"` : ''}></div><div class="article-copy"><p class="card-label">${escapeHtml(article.label || 'RESEARCH NOTE')}</p><h3 class="article-inline-title">${escapeHtml(article.title)}</h3><p class="article-inline-summary">${escapeHtml(article.description)}</p><span class="read-link">OPEN FULL NOTE ↗</span></div><span class="card-number">01 / 0${index + 1}</span><span class="article-edit-hint">HOVER TO EDIT TITLE + SUMMARY</span></a><label class="article-image-edit" for="image-edit-${escapeHtml(article.id)}">CHANGE IMAGE<input class="article-image-input" id="image-edit-${escapeHtml(article.id)}" type="file" accept="image/*" data-article-id="${escapeHtml(article.id)}"></label><button class="article-image-delete" type="button" data-article-id="${escapeHtml(article.id)}">DELETE IMAGE</button></article>`).join('');
            const cropDialog = document.getElementById('crop-dialog');
            const cropStage = document.getElementById('crop-stage');
            const cropImage = document.getElementById('crop-image');
            const cropFrame = document.getElementById('crop-frame');
            const confirmCrop = document.getElementById('confirm-crop');
            let cropArticleId = '';
            let cropSource = null;
            let cropScale = 1;
            let cropImageLeft = 0;
            let cropImageTop = 0;
            let cropImageWidth = 0;
            let cropImageHeight = 0;
            let cropSquare = 0;
            let cropSquareLeft = 0;
            let cropSquareTop = 0;
            let cropLocked = false;
            const openCropper = (imageData, articleId) => {
                if (!document.body.classList.contains('admin-mode'))
                    return;
                cropArticleId = articleId;
                cropSource = new Image();
                cropSource.onload = () => {
                    const side = cropStage.clientWidth;
                    cropScale = Math.max(side / cropSource.naturalWidth, side / cropSource.naturalHeight);
                    cropImageWidth = cropSource.naturalWidth * cropScale;
                    cropImageHeight = cropSource.naturalHeight * cropScale;
                    cropImageLeft = (side - cropImageWidth) / 2;
                    cropImageTop = (side - cropImageHeight) / 2;
                    cropSquare = Math.round(side * .75);
                    cropSquareLeft = Math.round((side - cropSquare) / 2);
                    cropSquareTop = cropSquareLeft;
                    cropImage.style.backgroundImage = `url('${imageData}')`;
                    cropImage.style.width = `${cropImageWidth}px`;
                    cropImage.style.height = `${cropImageHeight}px`;
                    cropImage.style.left = `${cropImageLeft}px`;
                    cropImage.style.top = `${cropImageTop}px`;
                    cropFrame.style.width = `${cropSquare}px`;
                    cropFrame.style.height = `${cropSquare}px`;
                    cropFrame.style.left = `${cropSquareLeft}px`;
                    cropFrame.style.top = `${cropSquareTop}px`;
                    cropLocked = false;
                    cropFrame.classList.remove('locked');
                    confirmCrop.disabled = true;
                    cropDialog.showModal();
                }
                ;
                cropSource.src = imageData;
            }
            ;
            grid.querySelectorAll('.article-image').forEach( (image) => image.addEventListener('pointerdown', (event) => {
                if (!document.body.classList.contains('admin-mode') || !image.style.backgroundImage)
                    return;
                event.preventDefault();
                event.stopPropagation();
                image.setPointerCapture(event.pointerId);
                const articleId = image.closest('.article-card').dataset.articleId;
                const startX = event.clientX;
                const startY = event.clientY;
                const current = getArticles().find( (item) => item.id === articleId);
                const startPosition = (current.imagePosition || '50% 50%').split(' ').map( (value) => parseFloat(value));
                const move = (moveEvent) => {
                    const x = Math.max(0, Math.min(100, startPosition[0] + ((moveEvent.clientX - startX) / image.clientWidth) * 100));
                    const y = Math.max(0, Math.min(100, startPosition[1] + ((moveEvent.clientY - startY) / image.clientHeight) * 100));
                    image.style.backgroundPosition = `${x}% ${y}%`;
                }
                ;
                const finish = () => {
                    const position = image.style.backgroundPosition.split(' ');
                    const updated = getArticles();
                    const article = updated.find( (item) => item.id === articleId);
                    if (article) {
                        article.imagePosition = position.join(' ');
                        saveArticles(updated);
                    }
                    image.removeEventListener('pointermove', move);
                    image.removeEventListener('pointerup', finish);
                }
                ;
                image.addEventListener('pointermove', move);
                image.addEventListener('pointerup', finish);
            }
            ));
            grid.querySelectorAll('.article-image-input').forEach( (input) => input.addEventListener('change', (event) => {
                const file = event.target.files[0];
                if (!file)
                    return;
                const temporaryUrl = URL.createObjectURL(file);
                const source = new Image();
                source.onload = () => {
                    const scale = Math.min(1, 1600 / Math.max(source.naturalWidth, source.naturalHeight));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.max(1, Math.round(source.naturalWidth * scale));
                    canvas.height = Math.max(1, Math.round(source.naturalHeight * scale));
                    canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
                    const updated = getArticles();
                    const article = updated.find( (item) => item.id === input.dataset.articleId);
                    if (!article)
                        return;
                    article.image = canvas.toDataURL('image/jpeg', .84);
                    article.imagePosition = '50% 50%';
                    saveArticles(updated);
                    renderArticles();
                    URL.revokeObjectURL(temporaryUrl);
                }
                ;
                source.src = temporaryUrl;
            }
            ));
            grid.querySelectorAll('.article-image-delete').forEach( (button) => button.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                if (!document.body.classList.contains('admin-mode'))
                    return;
                const updated = getArticles();
                const article = updated.find( (item) => item.id === button.dataset.articleId);
                if (!article)
                    return;
                article.image = '';
                article.imagePosition = '50% 50%';
                saveArticles(updated);
                renderArticles();
            }
            ));
            cropFrame.onpointerdown = (event) => {
                if (cropLocked)
                    return;
                event.preventDefault();
                cropFrame.setPointerCapture(event.pointerId);
                const startX = event.clientX;
                const startY = event.clientY;
                const initialX = cropSquareLeft;
                const initialY = cropSquareTop;
                const side = cropStage.clientWidth;
                const move = (moveEvent) => {
                    cropSquareLeft = Math.max(0, Math.min(side - cropSquare, initialX + moveEvent.clientX - startX));
                    cropSquareTop = Math.max(0, Math.min(side - cropSquare, initialY + moveEvent.clientY - startY));
                    cropFrame.style.left = `${cropSquareLeft}px`;
                    cropFrame.style.top = `${cropSquareTop}px`;
                }
                ;
                const finish = () => {
                    cropFrame.removeEventListener('pointermove', move);
                    cropFrame.removeEventListener('pointerup', finish);
                }
                ;
                cropFrame.addEventListener('pointermove', move);
                cropFrame.addEventListener('pointerup', finish);
            }
            ;
            cropFrame.ondblclick = () => {
                cropLocked = true;
                cropFrame.classList.add('locked');
                confirmCrop.disabled = false;
            }
            ;
            confirmCrop.onclick = () => {
                if (!cropLocked)
                    return;
                const sourceX = Math.max(0, (cropSquareLeft - cropImageLeft) / cropScale);
                const sourceY = Math.max(0, (cropSquareTop - cropImageTop) / cropScale);
                const sourceSide = cropSquare / cropScale;
                const canvas = document.createElement('canvas');
                canvas.width = 900;
                canvas.height = 900;
                canvas.getContext('2d').drawImage(cropSource, sourceX, sourceY, sourceSide, sourceSide, 0, 0, 900, 900);
                const updated = getArticles();
                const article = updated.find( (item) => item.id === cropArticleId);
                if (article) {
                    article.image = canvas.toDataURL('image/jpeg', .9);
                    saveArticles(updated);
                    renderArticles();
                }
                cropDialog.close();
            }
            ;
            document.getElementById('cancel-crop').onclick = () => cropDialog.close();
            empty.hidden = articles.length > 0;
        }
        renderArticles();

        const dialog = document.getElementById('article-dialog');
        document.getElementById('open-form').addEventListener('click', () => dialog.showModal());
        document.getElementById('article-form').addEventListener('submit', (event) => {
            event.preventDefault();
            const title = document.getElementById('article-title').value.trim();
            const label = document.getElementById('article-label').value.trim();
            const description = document.getElementById('article-description').value.trim();
            const file = document.getElementById('article-image').files[0];
            const finish = (image) => {
                const id = `${Date.now()}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;
                saveArticles([...getArticles(), {
                    id,
                    title,
                    label: label || 'RESEARCH NOTE',
                    description,
                    image: image || ''
                }]);
                renderArticles();
                document.getElementById('article-form').reset();
                dialog.close();
            }
            ;
            if (file) {
                const reader = new FileReader();
                reader.onload = () => finish(reader.result);
                reader.readAsDataURL(file);
            } else
                finish('');
        }
        );
    }

    document.querySelectorAll('.tab').forEach( (tab) => tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach( (item) => {
            item.classList.toggle('active', item === tab);
            item.setAttribute('aria-selected', item === tab);
        }
        );
        document.querySelectorAll('.tab-panel').forEach( (panel) => {
            panel.hidden = panel.id !== tab.dataset.tab;
            panel.classList.toggle('active', panel.id === tab.dataset.tab);
        }
        );
    }
    ));

    const detail = document.getElementById('article-detail');
    if (detail) {
        const id = new URLSearchParams(window.location.search).get('id');
        const article = getArticles().find( (item) => item.id === id);
        if (!article) {
            detail.innerHTML = '<div class="missing"><p class="eyebrow">404 / NOTE NOT FOUND</p><h1>This page is still unwritten.</h1><a class="button" href="index.html">Return to archive</a></div>';
            return;
        }
        const detailContent = `<section class="detail-hero"><p class="eyebrow">${escapeHtml(article.label || 'RESEARCH NOTE')}</p><h1>${escapeHtml(article.title)}</h1><p class="detail-meta">PERSONAL ARCHIVE · ${new Date().getFullYear()}</p></section>${article.image ? `<img class="detail-image" src="${article.image}" alt="">` : ''}<hr class="detail-rule"><div class="detail-content">${escapeHtml(article.description)}</div>`;
        const previewMode = new URLSearchParams(window.location.search).get('preview') === '1';
        const wireBackButtons = (root) => root.querySelectorAll('.page-back-button').forEach( (button) => button.addEventListener('click', () => {
            window.location.href = 'index.html?return=1';
        }
        ));
        const pagesKey = `reacted-pages-${article.id}`;
        const publicPages = () => {
            let savedPages = [];
            try {
                savedPages = JSON.parse(localStorage.getItem(pagesKey)) || [];
            } catch (error) {}
            if (!savedPages.length)
                return detailContent;
            return `<section class="detail-canvas detail-public-canvas">${savedPages.map( (page, pageIndex) => `<section class="detail-page-section" data-page-section="${pageIndex}">${pageIndex > 0 ? '<button class="page-back-button" type="button">← Back to main page</button>' : ''}${page.base ? detailContent : ''}${(page.elements || []).map( (item) => item.type === 'image' ? `<img class="page-element is-image" style="left:${Number(item.x) || 0}%;top:${Number(item.y) || 0}px;${item.width ? `width:${Number(item.width)}px;` : ''}${item.height ? `height:${Number(item.height)}px;` : ''}" src="${escapeHtml(item.value)}" alt="">` : item.type === 'line' ? `<div class="page-element is-line" style="top:${Number(item.y) || 0}px"></div>` : `<div class="page-element is-text" style="left:${Number(item.x) || 0}%;top:${Number(item.y) || 0}px;font-family:${escapeHtml(item.font || 'DM Sans')};font-size:${Number(item.fontSize) || 17}px;font-weight:${item.bold ? '700' : '400'};color:${escapeHtml(item.color || '#ecece8')};${item.width ? `width:${Number(item.width)}px;` : ''}${item.height ? `height:${Number(item.height)}px;` : ''}">${escapeHtml(item.value || '')}</div>`).join('')}</section>`).join('')}</section>`;
        }
        ;
        const setupReaderTools = (root) => {
            const canvas = root.querySelector('.detail-public-canvas');
            const notesPanel = root.querySelector('.reader-notes-panel');
            const notesInput = root.querySelector('.reader-notes-input');
            const userKey = sessionStorage.getItem('reacted-current-user') || 'reader';
            const notesKey = `reacted-reader-notes-${userKey}-${article.id}`;
            notesInput.value = localStorage.getItem(notesKey) || '';
            root.querySelector('.reader-add-notes').addEventListener('click', () => {
                notesPanel.hidden = !notesPanel.hidden;
                if (!notesPanel.hidden)
                    notesInput.focus();
            }
            );
            root.querySelector('.reader-save-notes').addEventListener('click', () => {
                localStorage.setItem(notesKey, notesInput.value);
                root.querySelector('.reader-note-status').textContent = 'Saved locally';
            }
            );
            root.querySelector('.reader-highlight').addEventListener('click', () => {
                const selection = window.getSelection();
                if (!selection || selection.isCollapsed || !canvas.contains(selection.anchorNode))
                    return;
                document.execCommand('backColor', false, '#756744');
                selection.removeAllRanges();
            }
            );
            const voiceButton = root.querySelector('.reader-voice');
            let speaking = false;
            voiceButton.addEventListener('click', () => {
                if (!('speechSynthesis' in window))
                    return;
                if (speaking) {
                    window.speechSynthesis.cancel();
                    speaking = false;
                    voiceButton.textContent = '▶ Voice over';
                    return;
                }
                const speech = new SpeechSynthesisUtterance(canvas.innerText);
                speech.rate = .82;
                speech.onend = () => {
                    speaking = false;
                    voiceButton.textContent = '▶ Voice over';
                }
                ;
                speaking = true;
                voiceButton.textContent = '■ Stop voice over';
                window.speechSynthesis.cancel();
                window.speechSynthesis.speak(speech);
            }
            );
        }
        ;
        const readerSidebar = '<aside class="reader-sidebar"><p class="eyebrow">READER TOOLS</p><h3>Make it yours.</h3><p>These tools change only your personal reading view.</p><button class="button reader-tool reader-add-notes" type="button">+ Add notes</button><div class="reader-notes-panel" hidden><textarea class="reader-notes-input" placeholder="Write a private note..."></textarea><button class="button reader-save-notes" type="button">Save note</button><small class="reader-note-status">Private to you</small></div><button class="button reader-tool reader-highlight" type="button">Highlight selection</button><button class="button reader-tool reader-voice" type="button">▶ Voice over</button></aside>';
        if (previewMode || sessionStorage.getItem('reacted-admin-session') !== 'true') {
            detail.innerHTML = `<div class="reader-layout">${readerSidebar}${publicPages()}</div>`;
            wireBackButtons(detail);
            setupReaderTools(detail);
        } else {
            detail.innerHTML = `<div class="detail-editor-layout"><aside class="detail-sidebar"><p class="eyebrow">PAGE BUILDER</p><h3>Build this note.</h3><p>Pages continue vertically. Scroll to read the complete article.</p><div class="page-list" id="page-list"></div><button class="button detail-tool add-page-button" id="add-page" type="button">+ Add another page</button><button class="button detail-tool" id="preview-page" type="button">↗ Preview as user</button><button class="button detail-tool" id="add-page-text" type="button">+ Add text</button><button class="button detail-tool" id="add-page-line" type="button">+ Add line</button><label class="button detail-tool detail-drop" for="page-image-input">+ Add image<input id="page-image-input" type="file" accept="image/*" hidden></label><p class="detail-save-note">● Saving live · unlimited pages</p></aside><section class="detail-canvas" id="detail-canvas"></section><aside class="type-toolbar" id="type-toolbar" hidden><button class="toolbar-close" id="close-type-toolbar" type="button">×</button><p class="eyebrow">TEXT STYLE</p><h3>Shape your text.</h3><label>Font<select id="text-font"><option value="DM Sans">DM Sans</option><option value="Libre Baskerville">Libre Baskerville</option><option value="DM Mono">DM Mono</option><option value="Georgia">Georgia</option><option value="Arial">Arial</option></select></label><label>Color<select id="text-color"><option value="#ecece8">Soft white</option><option value="#9ba79c">Sage</option><option value="#c9a978">Warm gold</option><option value="#b99494">Muted rose</option><option value="#7f9bad">Slate blue</option></select></label><button class="button detail-tool" id="text-bold" type="button">Make bold</button><button class="button detail-tool" id="text-resize" type="button">Enable resize</button><small>Drag the bottom-right border to resize.</small></aside></div>`;
            const canvas = document.getElementById('detail-canvas');
            let pages = [];
            try {
                pages = JSON.parse(localStorage.getItem(pagesKey)) || [];
            } catch (error) {}
            if (!pages.length)
                pages = [{
                    id: `${article.id}-page-1`,
                    elements: [],
                    base: true
                }];
            let activePage = 0;
            let selectedText = null;
            let selectedElement = null;
            let selectedImage = null;
            const toolbar = document.getElementById('type-toolbar');
            toolbar.querySelector('#text-font').insertAdjacentHTML('afterend', '<label id="text-size-label">Size <input id="text-size" type="range" min="1" max="100" value="17"><output id="text-size-value">17 px</output></label>');
            toolbar.querySelector('small').insertAdjacentHTML('beforebegin', '<div id="image-controls" hidden><label>Width <input id="image-width" type="range" min="40" max="900" value="270"><output id="image-width-value">270 px</output></label><label>Height <input id="image-height" type="range" min="40" max="900" value="230"><output id="image-height-value">230 px</output></label><button class="button detail-tool" id="delete-page-image" type="button">Delete image</button></div>');
            const savePages = () => {
                try {
                    localStorage.setItem(pagesKey, JSON.stringify(pages));
                } catch (error) {
                    alert('This image is too large to save. Please choose a smaller image.');
                }
            }
            ;
            const renderPageList = () => {
                const list = document.getElementById('page-list');
                list.innerHTML = pages.map( (page, index) => `<button class="page-choice ${index === activePage ? 'active' : ''}" type="button" data-page-index="${index}">PAGE ${index + 1}</button>`).join('');
                list.querySelectorAll('.page-choice').forEach( (button) => button.addEventListener('click', () => {
                    activePage = Number(button.dataset.pageIndex);
                    renderPage();
                    document.querySelector(`[data-page-section="${activePage}"]`).scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                ));
            }
            ;
            const renderPage = () => {
                selectedText = null;
                selectedImage = null;
                selectedElement = null;
                toolbar.hidden = true;
                canvas.innerHTML = pages.map( (page, pageIndex) => `<section class="detail-page-section" data-page-section="${pageIndex}">${pageIndex > 0 ? '<button class="page-back-button" type="button">← Back to main page</button>' : ''}${page.base ? detailContent : ''}</section>`).join('');
                wireBackButtons(canvas);
                if (pageIsBase()) {
                    const titleEditor = canvas.querySelector('.detail-hero h1');
                    const summaryEditor = canvas.querySelector('.detail-content');
                    [titleEditor, summaryEditor].forEach( (element) => {
                        element.contentEditable = 'true';
                        element.addEventListener('input', () => {
                            const updated = getArticles();
                            const current = updated.find( (item) => item.id === article.id);
                            if (!current)
                                return;
                            if (element === titleEditor)
                                current.title = element.textContent.trim();
                            if (element === summaryEditor)
                                current.description = element.textContent.trim();
                            saveArticles(updated);
                        }
                        );
                    }
                    );
                }
                pages.forEach( (page, pageIndex) => page.elements.forEach( (item) => {
                    const element = item.type === 'image' ? document.createElement('img') : document.createElement('div');
                    element.className = `page-element is-${item.type}`;
                    element.style.left = `${item.x}%`;
                    element.style.top = `${item.y}px`;
                    if (item.type === 'line') {
                        element.style.left = '0';
                        element.style.width = '100%';
                    }
                    if (item.type === 'image')
                        element.src = item.value;
                    else
                        element.textContent = item.value || (item.type === 'text' ? 'Write your note here' : '');
                    if (item.type === 'text') {
                        element.contentEditable = 'true';
                        element.style.fontFamily = item.font || 'DM Sans';
                        element.style.fontSize = `${item.fontSize || 17}px`;
                        element.style.fontWeight = item.bold ? '700' : '400';
                        element.style.color = item.color || '#ecece8';
                        if (item.width)
                            element.style.width = `${item.width}px`;
                        if (item.height)
                            element.style.height = `${item.height}px`;
                        element.addEventListener('input', () => {
                            item.value = element.textContent;
                            savePages();
                        }
                        );
                        element.addEventListener('paste', (event) => {
                            event.preventDefault();
                            const text = event.clipboardData.getData('text/plain');
                            document.execCommand('insertText', false, text);
                            item.value = element.textContent;
                            savePages();
                        }
                        );
                        element.addEventListener('keydown', (event) => {
                            if (event.key === 'Backspace' && element.textContent.trim() === '') {
                                event.preventDefault();
                                const itemIndex = page.elements.indexOf(item);
                                if (itemIndex > -1)
                                    page.elements.splice(itemIndex, 1);
                                savePages();
                                renderPage();
                            }
                        }
                        );
                        element.addEventListener('click', () => {
                            activePage = pageIndex;
                            selectedText = item;
                            selectedImage = null;
                            selectedElement = element;
                            toolbar.hidden = false;
                            toolbar.querySelector('#image-controls').hidden = true;
                            toolbar.querySelectorAll('#text-font, #text-color, #text-size-label, #text-bold, #text-resize, small').forEach( (control) => control.hidden = false);
                            document.getElementById('text-font').value = item.font || 'DM Sans';
                            document.getElementById('text-color').value = item.color || '#ecece8';
                            document.getElementById('text-size').value = item.fontSize || 17;
                            document.getElementById('text-size-value').textContent = `${item.fontSize || 17} px`;
                            document.getElementById('text-bold').textContent = item.bold ? 'Remove bold' : 'Make bold';
                        }
                        );
                    } else if (item.type === 'image') {
                        if (item.width)
                            element.style.width = `${item.width}px`;
                        if (item.height)
                            element.style.height = `${item.height}px`;
                        element.addEventListener('click', () => {
                            activePage = pageIndex;
                            selectedImage = item;
                            selectedText = null;
                            selectedElement = element;
                            toolbar.hidden = false;
                            toolbar.querySelectorAll('#text-font, #text-color, #text-size-label, #text-bold, #text-resize, small').forEach( (control) => control.hidden = true);
                            toolbar.querySelector('#image-controls').hidden = false;
                            document.getElementById('image-width').value = item.width || element.offsetWidth;
                            document.getElementById('image-height').value = item.height || element.offsetHeight;
                            document.getElementById('image-width-value').textContent = `${item.width || element.offsetWidth} px`;
                            document.getElementById('image-height-value').textContent = `${item.height || element.offsetHeight} px`;
                        }
                        );
                    } else if (item.type === 'line') {
                        element.tabIndex = 0;
                        element.addEventListener('click', () => {
                            activePage = pageIndex;
                            element.focus();
                        }
                        );
                        element.addEventListener('keydown', (event) => {
                            if (event.key !== 'Backspace' && event.key !== 'Delete')
                                return;
                            event.preventDefault();
                            const itemIndex = page.elements.indexOf(item);
                            if (itemIndex > -1)
                                page.elements.splice(itemIndex, 1);
                            savePages();
                            renderPage();
                        }
                        );
                    }
                    document.querySelector(`[data-page-section="${pageIndex}"]`).appendChild(element);
                    element.addEventListener('pointerdown', (event) => {
                        if (item.type === 'text' && element.classList.contains('is-resizing') && event.offsetX > element.clientWidth - 18 && event.offsetY > element.clientHeight - 18) {
                            const finishResize = () => {
                                item.width = element.offsetWidth;
                                item.height = element.offsetHeight;
                                savePages();
                                element.removeEventListener('pointerup', finishResize);
                            }
                            ;
                            element.addEventListener('pointerup', finishResize);
                            return;
                        }
                        const startX = event.clientX;
                        const startY = event.clientY;
                        const startLeft = item.x;
                        const startTop = item.y;
                        const rect = canvas.getBoundingClientRect();
                        let dragging = false;
                        const move = (moveEvent) => {
                            if (!dragging && Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5)
                                return;
                            if (!dragging) {
                                dragging = true;
                                element.setPointerCapture(event.pointerId);
                            }
                            moveEvent.preventDefault();
                            if (item.type !== 'line') {
                                item.x = Math.max(1, Math.min(92, startLeft + ((moveEvent.clientX - startX) / rect.width) * 100));
                                element.style.left = `${item.x}%`;
                            }
                            item.y = Math.max(10, startTop + moveEvent.clientY - startY);
                            element.style.top = `${item.y}px`;
                        }
                        ;
                        const finish = () => {
                            element.removeEventListener('pointermove', move);
                            element.removeEventListener('pointerup', finish);
                            if (dragging)
                                savePages();
                        }
                        ;
                        element.addEventListener('pointermove', move);
                        element.addEventListener('pointerup', finish);
                    }
                    );
                }
                ));
                renderPageList();
            }
            ;
            const pageIsBase = () => pages[activePage] && pages[activePage].base;
            const addElement = (item) => {
                pages[activePage].elements.push(item);
                savePages();
                renderPage();
            }
            ;
            document.getElementById('add-page').addEventListener('click', () => {
                pages.push({
                    id: `${article.id}-page-${pages.length + 1}`,
                    elements: [],
                    base: false
                });
                activePage = pages.length - 1;
                savePages();
                renderPage();
                document.querySelector(`[data-page-section="${activePage}"]`).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            );
            document.getElementById('preview-page').addEventListener('click', () => {
                window.location.href = `article.html?id=${encodeURIComponent(article.id)}&preview=1`;
            }
            );
            document.getElementById('add-page-text').addEventListener('click', () => addElement({
                type: 'text',
                value: 'Write your note here',
                x: 8,
                y: 350
            }));
            document.getElementById('add-page-line').addEventListener('click', () => addElement({
                type: 'line',
                value: '',
                x: 8,
                y: 420
            }));
            document.getElementById('page-image-input').addEventListener('change', (event) => {
                const file = event.target.files[0];
                if (!file)
                    return;
                const temporaryUrl = URL.createObjectURL(file);
                const source = new Image();
                source.onload = () => {
                    const maxSide = 1400;
                    const scale = Math.min(1, maxSide / Math.max(source.naturalWidth, source.naturalHeight));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.max(1, Math.round(source.naturalWidth * scale));
                    canvas.height = Math.max(1, Math.round(source.naturalHeight * scale));
                    canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
                    addElement({
                        type: 'image',
                        value: canvas.toDataURL('image/jpeg', .82),
                        x: 8,
                        y: 480,
                        width: 180,
                        height: 140
                    });
                    URL.revokeObjectURL(temporaryUrl);
                }
                ;
                source.src = temporaryUrl;
            }
            );
            document.getElementById('close-type-toolbar').addEventListener('click', () => {
                document.getElementById('type-toolbar').hidden = true;
                selectedText = null;
                selectedElement = null;
            }
            );
            document.getElementById('text-font').addEventListener('change', (event) => {
                if (!selectedText || !selectedElement)
                    return;
                selectedText.font = event.target.value;
                selectedElement.style.fontFamily = selectedText.font;
                savePages();
            }
            );
            document.getElementById('text-color').addEventListener('change', (event) => {
                if (!selectedText || !selectedElement)
                    return;
                selectedText.color = event.target.value;
                selectedElement.style.color = selectedText.color;
                savePages();
            }
            );
            document.getElementById('text-size').addEventListener('input', (event) => {
                if (!selectedText || !selectedElement)
                    return;
                selectedText.fontSize = Number(event.target.value);
                selectedElement.style.fontSize = `${selectedText.fontSize}px`;
                document.getElementById('text-size-value').textContent = `${selectedText.fontSize} px`;
                savePages();
            }
            );
            document.getElementById('text-bold').addEventListener('click', () => {
                if (!selectedText || !selectedElement)
                    return;
                selectedText.bold = !selectedText.bold;
                selectedElement.style.fontWeight = selectedText.bold ? '700' : '400';
                document.getElementById('text-bold').textContent = selectedText.bold ? 'Remove bold' : 'Make bold';
                savePages();
            }
            );
            document.getElementById('text-resize').addEventListener('click', () => {
                if (!selectedElement)
                    return;
                selectedElement.classList.toggle('is-resizing');
                document.getElementById('text-resize').textContent = selectedElement.classList.contains('is-resizing') ? 'Disable resize' : 'Enable resize';
            }
            );
            document.getElementById('image-width').addEventListener('input', (event) => {
                if (!selectedImage || !selectedElement)
                    return;
                selectedImage.width = Number(event.target.value);
                selectedElement.style.width = `${selectedImage.width}px`;
                document.getElementById('image-width-value').textContent = `${selectedImage.width} px`;
                savePages();
            }
            );
            document.getElementById('image-height').addEventListener('input', (event) => {
                if (!selectedImage || !selectedElement)
                    return;
                selectedImage.height = Number(event.target.value);
                selectedElement.style.height = `${selectedImage.height}px`;
                document.getElementById('image-height-value').textContent = `${selectedImage.height} px`;
                savePages();
            }
            );
            document.getElementById('delete-page-image').addEventListener('click', () => {
                if (!selectedImage)
                    return;
                const page = pages[activePage];
                const imageIndex = page.elements.indexOf(selectedImage);
                if (imageIndex > -1)
                    page.elements.splice(imageIndex, 1);
                savePages();
                renderPage();
            }
            );
            renderPage();
        }
    }

    const intro = document.getElementById('intro-screen');
    const authScreen = document.getElementById('auth-screen');
    if (intro && authScreen) {
        const introTimer = window.setTimeout( () => {
            intro.remove();
            authScreen.hidden = false;
            document.body.classList.add('app-ready');
        }
        , 4500);
        const authForms = {
            login: document.getElementById('login-form'),
            signup: document.getElementById('signup-form'),
            admin: document.getElementById('admin-form')
        };
        document.querySelectorAll('.auth-tab').forEach( (tab) => tab.addEventListener('click', () => {
            document.querySelectorAll('.auth-tab').forEach( (item) => item.classList.toggle('active', item === tab));
            Object.entries(authForms).forEach( ([name,form]) => {
                form.hidden = name !== tab.dataset.auth;
                form.classList.toggle('active', name === tab.dataset.auth);
            }
            );
            document.getElementById('admin-view').hidden = true;
        }
        ));
        const usersKey = 'reacted-users';
        const getUsers = () => {
            try {
                return JSON.parse(localStorage.getItem(usersKey)) || [];
            } catch (error) {
                return [];
            }
        }
        ;
        const showApp = (isAdmin) => {
            authScreen.remove();
            if (!isAdmin) {
                sessionStorage.removeItem('reacted-admin-session');
                document.body.classList.remove('admin-mode');
                document.getElementById('open-form').hidden = true;
                const email = document.getElementById('login-email').value.trim().toLowerCase();
                sessionStorage.setItem('reacted-current-user', email);
                localStorage.setItem('reacted-last-user', email);
                return;
            }
            sessionStorage.setItem('reacted-admin-session', 'true');
            localStorage.setItem('reacted-admin-return', 'true');
            document.body.classList.add('admin-mode');
            const toolbar = document.getElementById('admin-toolbar');
            toolbar.hidden = false;
            document.getElementById('open-form').hidden = false;
            const editsKey = 'reacted-live-edits';
            let edits = {};
            try {
                edits = JSON.parse(localStorage.getItem(editsKey)) || {};
            } catch (error) {}
            document.querySelectorAll('[data-edit-key]').forEach( (element) => {
                const key = element.dataset.editKey;
                if (edits[key])
                    element.innerHTML = edits[key];
                element.contentEditable = 'true';
                element.addEventListener('input', () => {
                    edits[key] = element.innerHTML;
                    localStorage.setItem(editsKey, JSON.stringify(edits));
                }
                );
            }
            );
            document.querySelectorAll('.article-card').forEach( (card) => {
                const articleId = card.dataset.articleId;
                const title = card.querySelector('.article-inline-title');
                const summary = card.querySelector('.article-inline-summary');
                [title, summary].forEach( (element) => {
                    element.contentEditable = 'true';
                    element.addEventListener('click', (event) => event.preventDefault());
                    element.addEventListener('input', () => {
                        const articles = getArticles();
                        const article = articles.find( (item) => item.id === articleId);
                        if (!article)
                            return;
                        if (element === title)
                            article.title = element.textContent.trim();
                        if (element === summary)
                            article.description = element.textContent.trim();
                        saveArticles(articles);
                    }
                    );
                }
                );
            }
            );
            document.getElementById('admin-exit').addEventListener('click', () => {
                sessionStorage.removeItem('reacted-admin-session');
                window.location.reload();
            }
            );
        }
        ;
        const message = (id, text, good) => {
            const element = document.getElementById(id);
            element.textContent = text;
            element.style.color = good ? '#9ba79c' : '';
        }
        ;
        document.getElementById('signup-form').addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('signup-email').value.trim().toLowerCase();
            const password = document.getElementById('signup-password').value;
            const confirm = document.getElementById('signup-confirm').value;
            if (password !== confirm) {
                message('signup-message', 'Passwords do not match.');
                return;
            }
            const users = getUsers();
            if (users.some( (user) => user.email === email)) {
                message('signup-message', 'An account with this email already exists.');
                return;
            }
            users.push({
                email,
                password,
                createdAt: new Date().toISOString()
            });
            localStorage.setItem(usersKey, JSON.stringify(users));
            document.getElementById('login-email').value = email;
            document.querySelector('[data-auth="login"]').click();
            message('login-message', 'Account created. Log in with your new password.', true);
        }
        );
        document.getElementById('login-form').addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('login-email').value.trim().toLowerCase();
            const password = document.getElementById('login-password').value;
            if (getUsers().some( (user) => user.email === email && user.password === password))
                showApp(false);
            else
                message('login-message', 'Email or password is not correct.');
        }
        );
        document.getElementById('admin-form').addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('admin-email').value.trim().toLowerCase();
            const password = document.getElementById('admin-password').value;
            if (email !== 'tribhhuvanwork@gmail.com' || password !== 'Jraptor@1029384756') {
                message('admin-message', 'Admin details are not correct.');
                return;
            }
            showApp(true);
        }
        );
        document.getElementById('admin-logout').addEventListener('click', () => {
            document.querySelector('.auth-tabs').hidden = false;
            document.getElementById('admin-view').hidden = true;
            authForms.admin.hidden = false;
        }
        );
        if (new URLSearchParams(window.location.search).get('return') === '1') {
            const lastUser = localStorage.getItem('reacted-last-user');
            if (lastUser)
                sessionStorage.setItem('reacted-current-user', lastUser);
            if (localStorage.getItem('reacted-admin-return') === 'true')
                sessionStorage.setItem('reacted-admin-session', 'true');
            localStorage.removeItem('reacted-admin-return');
        }
        const activeAdmin = sessionStorage.getItem('reacted-admin-session') === 'true';
        const activeUser = sessionStorage.getItem('reacted-current-user');
        if (activeAdmin || activeUser) {
            window.clearTimeout(introTimer);
            if (activeUser)
                document.getElementById('login-email').value = activeUser;
            intro.remove();
            document.body.classList.add('app-ready');
            showApp(activeAdmin);
        }
    }
}
)();
