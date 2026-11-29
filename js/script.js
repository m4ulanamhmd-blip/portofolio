document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initProjectsPage();
    initContactPage();
});

function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll('.reveal-on-scroll'));
    if (targets.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    document.documentElement.classList.add('js-motion');

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    // buat scroll reveal.
    targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
            el.classList.add('is-visible');
        } else {
            observer.observe(el);
        }
    });
}

function initProjectsPage() {
    const filterBar = document.getElementById('project-filter-bar');
    const grid = document.getElementById('projects-grid');
    if (!filterBar || !grid) return;

    const filterButtons = Array.from(filterBar.querySelectorAll('[data-filter]'));
    const items = Array.from(grid.querySelectorAll('[data-category]'));
    const emptyState = document.getElementById('projects-empty-state');
    const resetBtn = document.getElementById('reset-filter-btn');
    const statusEl = document.getElementById('project-count-status');

    function applyFilter(category) {
        let visibleCount = 0;

        items.forEach((item) => {
            const itemCategory = item.getAttribute('data-category');
            const matches = category === 'all' || itemCategory === category;
            item.hidden = !matches;
            if (matches) visibleCount += 1;
        });

        filterButtons.forEach((btn) => {
            const isSelected = btn.getAttribute('data-filter') === category;
            btn.setAttribute('aria-pressed', String(isSelected));
        });

        if (emptyState) {
            emptyState.hidden = visibleCount > 0;
        }

        if (statusEl) {
            statusEl.textContent =
                visibleCount === 0
                    ? 'Belum ada proyek pada kategori ini.'
                    : `Menampilkan ${visibleCount} entri proyek.`;
        }
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            applyFilter(btn.getAttribute('data-filter') || 'all');
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            applyFilter('all');
            const allButton = filterBar.querySelector('[data-filter="all"]');
            if (allButton) allButton.focus();
        });
    }

    const modalEl = document.getElementById('projectDetailModal');
    if (!modalEl || typeof bootstrap === 'undefined') return;

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    const modalTitle = document.getElementById('modal-project-title');
    const modalMeta = document.getElementById('modal-project-meta');
    const modalImage = document.getElementById('modal-project-image');
    const modalDesc = document.getElementById('modal-project-desc');
    const modalStack = document.getElementById('modal-project-stack');
    const modalNote = document.getElementById('modal-project-note');

    document.querySelectorAll('[data-project-detail]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            if (modalTitle) modalTitle.textContent = trigger.dataset.title || '';
            if (modalMeta) modalMeta.textContent = `${trigger.dataset.year || ''} / ${trigger.dataset.role || ''}`;
            if (modalDesc) modalDesc.textContent = trigger.dataset.desc || '';
            if (modalStack) modalStack.textContent = trigger.dataset.stack || '';
            if (modalNote) modalNote.textContent = trigger.dataset.note || '';
            if (modalImage) {
                modalImage.src = trigger.dataset.image || '';
                modalImage.alt = trigger.dataset.imageAlt || 'Pratinjau proyek';
                if (trigger.dataset.imgWidth) modalImage.width = Number(trigger.dataset.imgWidth);
                if (trigger.dataset.imgHeight) modalImage.height = Number(trigger.dataset.imgHeight);
            }
            modalInstance.show();
        });
    });
}

function initContactPage() {
    initCopyButtons();

    const form = document.getElementById('contact-form');
    if (!form) return;

    const summary = document.getElementById('form-error-summary');
    const statusPanel = document.getElementById('form-status-panel');
    const submitBtn = document.getElementById('contact-submit-btn');

    const fields = [
        {
            input: document.getElementById('contact-name'),
            error: document.getElementById('contact-name-error'),
            validate: (val) => (val.trim().length >= 2 ? '' : 'Masukkan nama lengkap minimal 2 karakter.')
        },
        {
            input: document.getElementById('contact-email'),
            error: document.getElementById('contact-email-error'),
            validate: (val) =>
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
                    ? ''
                    : 'Masukkan alamat email yang valid (contoh: nama@domain.com).'
        },
        {
            input: document.getElementById('contact-subject'),
            error: document.getElementById('contact-subject-error'),
            validate: (val) => (val.trim().length >= 3 ? '' : 'Masukkan subjek pesan minimal 3 karakter.')
        },
        {
            input: document.getElementById('contact-message'),
            error: document.getElementById('contact-message-error'),
            validate: (val) => (val.trim().length >= 10 ? '' : 'Tulis pesan minimal 10 karakter.')
        }
    ];

    function validateField(field) {
        if (!field.input || !field.error) return true;
        const message = field.validate(field.input.value);
        const hasError = message.length > 0;
        field.input.setAttribute('aria-invalid', String(hasError));
        field.error.textContent = message;
        field.error.hidden = !hasError;
        return !hasError;
    }

    fields.forEach((field) => {
        if (!field.input) return;
        field.input.addEventListener('input', () => {
            if (field.input.getAttribute('aria-invalid') === 'true') {
                validateField(field);
            }
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const invalidInputs = [];
        fields.forEach((field) => {
            const ok = validateField(field);
            if (!ok && field.input) invalidInputs.push(field.input);
        });

        if (invalidInputs.length > 0) {
            if (summary) {
                summary.textContent = `Terdapat ${invalidInputs.length} kolom yang perlu diperbaiki sebelum mengirim pesan.`;
                summary.hidden = false;
            }
            if (statusPanel) statusPanel.hidden = true;
            invalidInputs[0].focus();
            return;
        }

        if (summary) summary.hidden = true;

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'MEMVALIDASI...';
        }

        if (statusPanel) {
            statusPanel.classList.remove('is-error');
            statusPanel.hidden = false;
            statusPanel.innerHTML =
                '<p class="mono-meta mb-1 accent-marker">STATUS: MEMPROSES</p>' +
                '<p class="mb-0">Memvalidasi data formulir pada sisi klien...</p>';
        }

        // situs statis, ga pake backend: konfirmasi validasi klien secara jujur dan reset setelah delay singkat
        window.setTimeout(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'KIRIM PESAN';
            }

            if (statusPanel) {
                statusPanel.innerHTML =
                    '<p class="mono-meta mb-1 accent-marker">STATUS: TERVALIDASI (MODE STATIS)</p>' +
                    '<p class="mb-0">Belum pake backend wakk, lanjut DM ajaaa okeyyy.</p>';
            }

            form.reset();
            fields.forEach((field) => {
                if (field.input) field.input.setAttribute('aria-invalid', 'false');
                if (field.error) field.error.hidden = true;
            });
        }, 500);
    });
}

function copyWithTextarea(value) {
    const helper = document.createElement('textarea');
    helper.value = value;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
}

function initCopyButtons() {
    const buttons = Array.from(document.querySelectorAll('[data-copy-value]'));
    if (buttons.length === 0) return;

    const liveRegion = document.getElementById('copy-live-region');

    buttons.forEach((btn) => {
        const defaultLabel = btn.textContent.trim();

        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy-value') || '';
            if (!value) return;

            let copied = false;
            if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
                try {
                    await navigator.clipboard.writeText(value);
                    copied = true;
                } catch {
                    copied = copyWithTextarea(value);
                }
            } else {
                // tetep pake execCommand di file:// URLs where Clipboard API is restricted.
                copied = copyWithTextarea(value);
            }

            btn.textContent = copied ? 'TERSALIN' : 'GAGAL SALIN';
            if (liveRegion) {
                liveRegion.textContent = copied
                    ? `${value} disalin ke papan klip.`
                    : 'Gagal menyalin teks ke papan klip.';
            }

            window.setTimeout(() => {
                btn.textContent = defaultLabel;
            }, 1600);
        });
    });
}
