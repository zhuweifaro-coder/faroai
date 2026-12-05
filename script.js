function showSiteToast(message, tone = 'info') {
    const existing = document.querySelector('.site-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `site-toast site-toast-${tone}`;
    toast.setAttribute('role', tone === 'error' ? 'alert' : 'status');
    toast.setAttribute('aria-live', tone === 'error' ? 'assertive' : 'polite');
    toast.textContent = message;
    document.body.appendChild(toast);

    window.requestAnimationFrame(() => toast.classList.add('is-visible'));
    window.setTimeout(() => {
        toast.classList.remove('is-visible');
        window.setTimeout(() => toast.remove(), 260);
    }, 3200);
}

// 打开视频弹窗功能
function openVideo(url, event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }
    
    if (!url) {
        showSiteToast('视频链接无效。', 'error');
        return;
    }
    
    var videoId = '';
    var parts = url.split('v=');
    if (parts.length > 1) {
        videoId = parts[1].split('&')[0];
    } else {
        var lastPart = url.split('/').pop();
        videoId = lastPart.split('?')[0];
    }
    
    var videoModal = document.createElement('div');
    videoModal.setAttribute('id', 'videoModal');
    videoModal.style.position = 'fixed';
    videoModal.style.top = '0';
    videoModal.style.left = '0';
    videoModal.style.width = '100%';
    videoModal.style.height = '100%';
    videoModal.style.background = 'rgba(0,0,0,0.9)';
    videoModal.style.display = 'flex';
    videoModal.style.alignItems = 'center';
    videoModal.style.justifyContent = 'center';
    videoModal.style.zIndex = '10001';
    
    var videoContainer = document.createElement('div');
    videoContainer.style.maxWidth = '90%';
    videoContainer.style.maxHeight = '90%';
    videoContainer.style.background = 'white';
    videoContainer.style.borderRadius = '16px';
    videoContainer.style.overflow = 'hidden';
    videoContainer.style.boxShadow = '0 25px 50px rgba(0,0,0,0.3)';
    
    var videoWrapper = document.createElement('div');
    videoWrapper.style.position = 'relative';
    videoWrapper.style.paddingBottom = '56.25%';
    videoWrapper.style.height = '0';
    videoWrapper.style.background = '#000';
    
    var iframe = document.createElement('iframe');
    var embedUrl = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0';
    iframe.setAttribute('src', embedUrl);
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', 'true');
    iframe.style.position = 'absolute';
    iframe.style.top = '0';
    iframe.style.left = '0';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = '0';
    
    var closeBtn = document.createElement('button');
    closeBtn.innerHTML = '✕';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '-40px';
    closeBtn.style.right = '0';
    closeBtn.style.background = '#ff4444';
    closeBtn.style.color = 'white';
    closeBtn.style.border = 'none';
    closeBtn.style.width = '40px';
    closeBtn.style.height = '40px';
    closeBtn.style.borderRadius = '50%';
    closeBtn.style.fontSize = '20px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.zIndex = '10002';
    closeBtn.style.fontWeight = 'bold';
    closeBtn.style.lineHeight = '1';
    
    var closeVideo = function() {
        videoModal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(function() {
            if (document.body.contains(videoModal)) {
                document.body.removeChild(videoModal);
            }
        }, 300);
    };
    
    closeBtn.onclick = closeVideo;
    videoModal.onclick = function(e) {
        if (e.target === videoModal) {
            closeVideo();
        }
    };
    
    var escListener = function(e) {
        if (e.key === 'Escape') {
            closeVideo();
            document.removeEventListener('keydown', escListener);
        }
    };
    document.addEventListener('keydown', escListener);
    
    videoWrapper.appendChild(iframe);
    videoContainer.appendChild(videoWrapper);
    videoContainer.appendChild(closeBtn);
    videoModal.appendChild(videoContainer);
    document.body.appendChild(videoModal);
}

// 平滑滚动导航
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.header = document.querySelector('.header');
        this.initialize();
    }

    initialize() {
        this.links.forEach(function(link) {
            link.addEventListener('click', function(e) {
                var targetId = link.getAttribute('href');
                if (targetId === '#login' || targetId === '#signup') {
                    e.preventDefault();
                    this.showModal(targetId);
                    return;
                }
                
                if (targetId === '#') return;
                
                var targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    var headerOffset = 80;
                    var elementPosition = targetElement.getBoundingClientRect().top;
                    var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }.bind(this));
        }.bind(this));
    }

    showModal(type) {
        var modal = document.createElement('div');
        modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 10000;';

        var content = document.createElement('div');
        content.style.cssText = 'background: white; padding: 2rem; border-radius: 1rem; max-width: 400px; width: 90%; text-align: center;';

        var title = document.createElement('h3');
        title.style.cssText = 'margin-bottom: 1rem; color: #0f172a;';
        title.textContent = type === '#login' ? '欢迎登录' : '开始使用';

        var desc = document.createElement('p');
        desc.style.cssText = 'color: #64748b; margin-bottom: 1.5rem;';
        desc.textContent = 'Google/GitHub OAuth 已接入 Cloudflare Worker；正式使用前请确认 Worker 密钥与第三方回调地址配置完整。';

        var closeBtn = document.createElement('button');
        closeBtn.style.cssText = 'background: #6366f1; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; cursor: pointer; font-weight: 600;';
        closeBtn.textContent = '关闭';
        closeBtn.onclick = function() { document.body.removeChild(modal); };

        content.appendChild(title);
        content.appendChild(desc);
        content.appendChild(closeBtn);
        modal.appendChild(content);
        document.body.appendChild(modal);

        modal.onclick = function(e) {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        };
    }
}

// 移动端菜单
class MobileMenu {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.menuToggle = document.querySelector('.mobile-menu-btn');
        this.navMenu = document.querySelector('.nav-menu');
        this.navActions = document.querySelector('.nav-actions');
        if (!this.navbar || !this.menuToggle || !this.navMenu) return;

        this.mobile = window.matchMedia('(max-width: 768px)');
        this.navbar.classList.add('content-navigation');
        this.navMenu.id ||= 'mobile-menu';
        this.menuToggle.type = 'button';
        this.menuToggle.setAttribute('aria-controls', this.navMenu.id);

        // Keep every mobile destination inside one scrollable panel. Buttons
        // proxy their existing desktop controls so login behaviour stays shared.
        this.navActions?.querySelectorAll('a, button').forEach(control => {
            if (control.matches('[data-command-launcher]')) return;
            const item = document.createElement('li');
            const clone = control.cloneNode(true);
            item.className = 'content-mobile-link';
            if (control.matches('button')) {
                clone.addEventListener('click', event => {
                    event.preventDefault();
                    this.setOpen(false);
                    control.click();
                });
            }
            item.append(clone);
            this.navMenu.append(item);
        });

        this.menuToggle.addEventListener('click', () => {
            this.setOpen(this.menuToggle.getAttribute('aria-expanded') !== 'true');
        });
        this.navMenu.addEventListener('click', event => {
            if (event.target.closest('a')) this.setOpen(false);
        });
        document.addEventListener('click', event => {
            if (this.menuToggle.getAttribute('aria-expanded') === 'true' && !event.composedPath().includes(this.navbar)) {
                this.setOpen(false);
            }
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && this.menuToggle.getAttribute('aria-expanded') === 'true') {
                this.setOpen(false, true);
            }
        });
        this.mobile.addEventListener('change', () => this.setOpen(false));
        this.setOpen(false);
    }

    setOpen(open, restoreFocus = false) {
        open = this.mobile.matches && open;
        this.navMenu.classList.toggle('active', open);
        this.navActions?.classList.remove('active');
        this.navMenu.inert = this.mobile.matches && !open;
        this.menuToggle.setAttribute('aria-expanded', String(open));
        this.menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
        this.menuToggle.innerHTML = open
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
        if (restoreFocus) this.menuToggle.focus();
    }
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    new SmoothScroll();
    new MobileMenu();
    
    // 视频按钮点击处理
    var demoBtn = document.getElementById('demoBtn');
    if (demoBtn) {
        demoBtn.addEventListener('click', function(e) {
            openVideo('https://youtu.be/st534T7-mdE?si=mwsBvhXpfbUbUZNj', e);
        });
    }
    
});

// 添加淡入淡出动画样式
var style = document.createElement('style');
style.textContent = '@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeOut{from{opacity:1}to{opacity:0}}';
document.head.appendChild(style);

/* ─────────── 修复：登录/忘记密码模态框事件绑定 ─────────── */
(function bindAuthModals() {
    const loginModal = document.getElementById('loginModal');
    const forgotModal = document.getElementById('forgotPasswordModal');
    if (!loginModal) return;

    function openModal(m) {
        document.querySelectorAll('.modal').forEach(x => x.setAttribute('aria-hidden', 'true'));
        m.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        const firstInput = m.querySelector('input, button');
        firstInput && firstInput.focus();
    }
    function closeModal(m) {
        m.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }
    function closeAll() {
        document.querySelectorAll('.modal[aria-hidden="false"]').forEach(closeModal);
    }

    // 登录触发器（header + 任何 .btn-login-trigger）
    document.querySelectorAll('.btn-login-trigger').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            openModal(loginModal);
        });
    });

    // "忘记密码" → forgot 模态
    const forgotLink = document.getElementById('forgotPasswordLink');
    if (forgotLink && forgotModal) {
        forgotLink.addEventListener('click', e => {
            e.preventDefault();
            closeModal(loginModal);
            openModal(forgotModal);
        });
    }
    // "返回登录" link
    document.querySelectorAll('.link-back-login').forEach(l => {
        l.addEventListener('click', e => {
            e.preventDefault();
            if (forgotModal) closeModal(forgotModal);
            openModal(loginModal);
        });
    });

    // 关闭：close button / backdrop / ESC
    document.querySelectorAll('.modal').forEach(m => {
        m.querySelector('.modal-close')?.addEventListener('click', () => closeModal(m));
        m.querySelector('.modal-backdrop')?.addEventListener('click', () => closeModal(m));
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeAll();
    });

    // 密码可见性切换
    document.querySelectorAll('.password-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.closest('.form-group')?.querySelector('input[type="password"], input[type="text"]');
            if (!input) return;
            input.type = input.type === 'password' ? 'text' : 'password';
        });
    });

    // 表单提交：显示账号系统接入说明
    ['loginForm', 'forgotForm'].forEach(id => {
        const form = document.getElementById(id);
        form?.addEventListener('submit', e => {
            e.preventDefault();
            const errorEl = form.querySelector('.form-error');
            const message = '邮箱密码登录暂未开放，请使用 Google/GitHub OAuth，或通过联系方式申请试用。';
            if (errorEl) {
                errorEl.textContent = message;
                errorEl.hidden = false;
                errorEl.style.color = 'var(--primary-color, #2563eb)';
            } else {
                showSiteToast(message, 'info');
            }
        });
    });
})();

/* ─────────── 联系表单：静态站使用 mailto 发送 ─────────── */
(function bindContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const name = form.querySelector('#contactName')?.value.trim();
        const email = form.querySelector('#contactEmail')?.value.trim();
        const subjectValue = form.querySelector('#contactSubject')?.value || 'other';
        const message = form.querySelector('#contactMessage')?.value.trim();

        if (!name || !email || !message) {
            showSiteToast('请填写姓名、邮箱和内容。', 'error');
            return;
        }

        const subjectMap = {
            bug: '问题反馈',
            feature: '功能建议',
            business: '商务合作',
            billing: '费用咨询',
            other: '其他'
        };
        const subject = `FaroAI 联系表单 - ${subjectMap[subjectValue] || '其他'}`;
        const body = [
            `姓名：${name}`,
            `邮箱：${email}`,
            `主题：${subjectMap[subjectValue] || '其他'}`,
            '',
            message
        ].join('\n');
        window.location.href = `mailto:faro@vip.163.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
})();

/* ─────────── GitHub / Google OAuth 状态提示 ─────────── */
(function bindOAuth() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(() => {
        const oauthButtons = document.querySelectorAll('.btn-social[data-oauth-provider]');
        const status = document.getElementById('authStatus');
        const modalSubtitle = document.querySelector('#loginModal .modal-subtitle');
        const isHttpPage = window.location.protocol === 'http:' || window.location.protocol === 'https:';
        const isLocalStaticPreview = isHttpPage
            && ['127.0.0.1', 'localhost', '0.0.0.0'].includes(window.location.hostname)
            && !['8787', '8788'].includes(window.location.port);
        const canUseOAuth = isHttpPage && !isLocalStaticPreview;

        function setStatus(message, tone = 'info') {
            if (!status) return;
            status.textContent = message;
            status.dataset.tone = tone;
        }

        function cleanLoginQuery() {
            const url = new URL(window.location.href);
            ['login', 'provider', 'reason', 'logout'].forEach(key => url.searchParams.delete(key));
            window.history.replaceState({}, document.title, `${url.pathname}${url.search}${url.hash}`);
        }

        function updateLoggedInUser(user) {
            if (!user) return;
            const label = user.name || user.email || '已登录';
            document.querySelectorAll('.btn-login-trigger').forEach(trigger => {
                const text = trigger.querySelector('span') || trigger;
                text.textContent = label.length > 10 ? `${label.slice(0, 10)}...` : label;
                trigger.setAttribute('aria-label', `已登录：${label}`);
            });
            if (modalSubtitle) {
                modalSubtitle.textContent = `已通过 ${user.provider || 'OAuth'} 登录：${label}`;
            }
        }

        function handleQueryState() {
            const params = new URLSearchParams(window.location.search);
            const loginState = params.get('login');
            const provider = params.get('provider');
            const reason = params.get('reason');
            const logout = params.get('logout');

            if (loginState === 'success') {
                setStatus(`${provider || 'OAuth'} 授权成功，正在读取会话信息。`, 'success');
                cleanLoginQuery();
                return;
            }
            if (loginState === 'error') {
                setStatus(`OAuth 授权未完成：${reason || 'unknown_error'}。请检查 Cloudflare 环境变量和第三方回调地址。`, 'error');
                cleanLoginQuery();
                return;
            }
            if (logout) {
                setStatus('已退出 OAuth 会话。', 'info');
                cleanLoginQuery();
            }
        }

        function loadSession() {
            if (!isHttpPage) {
                setStatus('OAuth 后端已接入 Cloudflare Worker；请通过线上 HTTPS 地址使用。');
                return;
            }
            if (isLocalStaticPreview) {
                setStatus('当前是本地静态预览，不经过 Cloudflare Worker 会话接口；线上环境可使用 OAuth。');
                return;
            }

            fetch('/api/auth/session', {
                credentials: 'include',
                headers: { Accept: 'application/json' }
            })
                .then(response => (response.ok ? response.json() : null))
                .then(data => {
                    if (data?.authenticated && data.user) {
                        updateLoggedInUser(data.user);
                        setStatus(`已登录：${data.user.name || data.user.email || 'OAuth 用户'}。`, 'success');
                    }
                })
                .catch(() => {
                    setStatus('OAuth 前端入口已启用；当前预览环境未返回会话接口。', 'info');
                });
        }

        oauthButtons.forEach(btn => {
            btn.disabled = !canUseOAuth;
            btn.addEventListener('click', e => {
                e.preventDefault();
                const provider = btn.dataset.oauthProvider;
                if (!provider || !canUseOAuth) {
                    setStatus(isLocalStaticPreview ? '本地静态预览不包含 OAuth 后端，请通过线上 HTTPS 地址使用。' : '请通过 FaroAI 线上站点使用 OAuth。', 'error');
                    return;
                }

                btn.setAttribute('aria-busy', 'true');
                setStatus(`正在跳转到 ${provider} 授权页。`, 'info');
                window.location.href = `/api/auth/${provider}`;
            });
        });

        handleQueryState();
        loadSession();
    });
})();

/* ─────────── 网站访问量统计：累计访问 + 今日访问 ─────────── */
(function bindVisitStats() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(() => {
        const root = document.getElementById('visitorStats');
        if (!root) return;

        const totalEl = document.getElementById('visitTotal');
        const todayEl = document.getElementById('visitToday');
        const statusEl = document.getElementById('visitStatus');
        const isHttpPage = window.location.protocol === 'http:' || window.location.protocol === 'https:';
        const isLocalStaticPreview = isHttpPage
            && ['127.0.0.1', 'localhost', '0.0.0.0'].includes(window.location.hostname)
            && !['8787', '8788'].includes(window.location.port);
        root.dataset.visitState = 'loading';

        function formatCount(value) {
            const number = Number(value || 0);
            if (!Number.isFinite(number) || number < 0) return '--';
            return new Intl.NumberFormat('zh-CN').format(Math.floor(number));
        }

        function setStatus(message) {
            if (statusEl) statusEl.textContent = message;
        }

        function render(data, message, state = 'ready') {
            if (totalEl) totalEl.textContent = formatCount(data.total);
            if (todayEl) todayEl.textContent = formatCount(data.today);
            root.dataset.visitState = state;
            setStatus(message);
        }

        function localPreviewCount() {
            const today = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
            const totalKey = 'faroai.visit.preview.total';
            const todayKey = `faroai.visit.preview.day.${today}`;
            const total = Number(localStorage.getItem(totalKey) || 0) + 1;
            const todayCount = Number(localStorage.getItem(todayKey) || 0) + 1;
            localStorage.setItem(totalKey, String(total));
            localStorage.setItem(todayKey, String(todayCount));
            render({ total, today: todayCount }, '本地预览统计；线上将使用 /api/visits 同步。', 'preview');
        }

        if (!isHttpPage || isLocalStaticPreview) {
            localPreviewCount();
            return;
        }

        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 4200);

        fetch('/api/visits', {
            method: 'POST',
            credentials: 'same-origin',
            keepalive: true,
            signal: controller.signal,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },
            body: JSON.stringify({
                path: window.location.pathname || '/index.html'
            })
        })
            .then(response => (response.ok ? response.json() : Promise.reject(new Error(`visit_api_${response.status}`))))
            .then(data => {
                const sourceText = data.durable ? 'KV 持久统计' : '边缘缓存统计';
                const state = data.durable ? 'ready' : 'ephemeral';
                const boundary = data.durable ? '' : '，非持久审计数据';
                render(data, `按页面访问量统计，今日口径为 UTC+8；${sourceText}${boundary}。`, state);
            })
            .catch(() => {
                root.dataset.visitState = 'offline';
                setStatus('访问统计接口暂不可用，稍后会自动恢复显示。');
            })
            .finally(() => {
                window.clearTimeout(timeout);
            });
    });
})();

/* ─────────── 首页背景音乐：Mixkit Ode to Synths ─────────── */
(function bindHomeBgm() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(() => {
        const audio = document.getElementById('homeBgm');
        const toggle = document.getElementById('musicToggle');
        if (!audio || !toggle) return;

        const text = toggle.querySelector('.music-toggle-text');
        const hasSource = Boolean(audio.querySelector('source')?.getAttribute('src'));
        if (audio.dataset.disabled === 'true' || !hasSource) {
            toggle.hidden = true;
            return;
        }

        function setState(state) {
            const isPlaying = state === 'playing';
            const unavailable = state === 'unavailable';
            const ended = state === 'ended';
            toggle.classList.toggle('is-playing', isPlaying);
            toggle.classList.toggle('is-unavailable', unavailable);
            toggle.classList.toggle('is-ended', ended);
            toggle.hidden = unavailable;
            toggle.setAttribute('aria-pressed', String(isPlaying));
            toggle.disabled = unavailable;

            if (text) {
                if (isPlaying) text.textContent = '暂停背景音乐';
                else if (unavailable) text.textContent = '音乐文件待上传';
                else if (ended) text.textContent = '重新播放音乐';
                else text.textContent = '播放背景音乐';
            }
        }

        function pauseMusic() {
            audio.pause();
            setState('paused');
        }

        async function playMusic({ reset = false } = {}) {
            if (toggle.disabled) return;
            if (reset) audio.currentTime = 0;
            audio.loop = false;
            audio.volume = 0.26;

            try {
                await audio.play();
                setState('playing');
            } catch (error) {
                setState('paused');
            }
        }

        audio.addEventListener('playing', () => setState('playing'));
        audio.addEventListener('pause', () => setState('paused'));
        audio.addEventListener('ended', () => setState('ended'));
        audio.addEventListener('error', () => setState('unavailable'));

        toggle.addEventListener('click', () => {
            if (audio.paused) {
                playMusic({ reset: audio.ended });
            } else {
                pauseMusic();
            }
        });

        setState('paused');
    });
})();

/* ─────────── 首页动态科技感：粒子背景 + 工作流演示 ─────────── */
(function bindHomepageDynamics() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(() => {
        const canvas = document.getElementById('heroParticles');
        const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const connection = navigator.connection;
        const hero = canvas?.closest('.hero');
        let heroVisible = !('IntersectionObserver' in window);
        let syncParticles = () => {};

        function syncHeroMotion() {
            const paused = document.hidden || !heroVisible || motionPreference.matches
                || connection?.saveData === true || Boolean(document.getElementById('techIntro'));
            document.body.classList.toggle('hero-animation-paused', paused);
            syncParticles(paused);
        }

        document.addEventListener('visibilitychange', syncHeroMotion);
        document.addEventListener('faro:intro-dismissed', syncHeroMotion);
        motionPreference.addEventListener('change', syncHeroMotion);
        connection?.addEventListener('change', syncHeroMotion);
        if (hero && 'IntersectionObserver' in window) {
            new IntersectionObserver(entries => {
                heroVisible = entries.some(entry => entry.isIntersecting);
                syncHeroMotion();
            }, { threshold: 0 }).observe(hero);
        }

        const ctx = canvas?.getContext('2d');
        if (ctx) {
            const particles = [];
            let connectionDistance;
            let width = 0;
            let height = 0;
            let animationFrame;
            let running = false;
            let lastFrame = 0;
            let resizeTimer;

            function resizeCanvas() {
                const rect = canvas.getBoundingClientRect();
                const ratio = Math.min(window.devicePixelRatio || 1, 2);
                width = rect.width;
                height = rect.height;
                connectionDistance = window.innerWidth < 768 ? 92 : 118;
                canvas.width = Math.max(1, Math.floor(width * ratio));
                canvas.height = Math.max(1, Math.floor(height * ratio));
                ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            }

            function getParticleCount() {
                const areaCount = Math.round((width * height) / 18000);
                const mobileCap = window.innerWidth < 768 ? 28 : 62;
                const coreScale = (navigator.hardwareConcurrency || 4) <= 4 ? 0.72 : 1;
                return Math.max(16, Math.min(mobileCap, Math.round(areaCount * coreScale)));
            }

            function createParticle(index, total) {
                const angle = (index / Math.max(total, 1)) * Math.PI * 2;
                return {
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: Math.cos(angle) * (0.13 + Math.random() * 0.24),
                    vy: Math.sin(angle) * (0.13 + Math.random() * 0.24),
                    r: 1.2 + Math.random() * 2.2,
                    hue: Math.random() > 0.72 ? 5 : Math.random() > 0.42 ? 178 : 218
                };
            }

            function resetParticles() {
                const particleCount = getParticleCount();
                particles.length = 0;
                for (let i = 0; i < particleCount; i += 1) {
                    particles.push(createParticle(i, particleCount));
                }
            }

            function draw(timestamp) {
                if (!running) return;
                const elapsed = timestamp - lastFrame;
                // Cap drawing at 30 fps; keep the same speed on 60/120 Hz displays.
                if (lastFrame && elapsed < 1000 / 30 - 1) {
                    animationFrame = window.requestAnimationFrame(draw);
                    return;
                }
                const step = lastFrame ? Math.min(elapsed, 50) / (1000 / 60) : 1;
                lastFrame = timestamp;
                ctx.clearRect(0, 0, width, height);
                particles.forEach((p, i) => {
                    p.x += p.vx * step;
                    p.y += p.vy * step;
                    if (p.x < -20 || p.x > width + 20) p.vx *= -1;
                    if (p.y < -20 || p.y > height + 20) p.vy *= -1;

                    ctx.beginPath();
                    ctx.fillStyle = `hsla(${p.hue}, 78%, 56%, 0.42)`;
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fill();

                    for (let j = i + 1; j < particles.length; j += 1) {
                        const q = particles[j];
                        const dx = p.x - q.x;
                        const dy = p.y - q.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        if (distance < connectionDistance) {
                            ctx.beginPath();
                            ctx.strokeStyle = `rgba(37, 99, 235, ${0.16 * (1 - distance / connectionDistance)})`;
                            ctx.lineWidth = 1;
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(q.x, q.y);
                            ctx.stroke();
                        }
                    }
                });
                animationFrame = window.requestAnimationFrame(draw);
            }

            function startParticles() {
                if (running) return;
                running = true;
                lastFrame = 0;
                canvas.classList.add('is-running');
                animationFrame = window.requestAnimationFrame(draw);
            }

            function stopParticles() {
                running = false;
                canvas.classList.remove('is-running');
                if (animationFrame) window.cancelAnimationFrame(animationFrame);
            }

            resizeCanvas();
            resetParticles();
            syncParticles = paused => paused ? stopParticles() : startParticles();
            window.addEventListener('resize', () => {
                window.clearTimeout(resizeTimer);
                resizeTimer = window.setTimeout(() => {
                    resizeCanvas();
                    resetParticles();
                }, 120);
            });

        }
        if (hero) syncHeroMotion();

        const flows = {
            briefing: {
                title: '每日简报工作流',
                command: '微信：整理今天 AI 与自动化领域的重要消息，并按影响程度排序。',
                steps: [
                    ['接收入口', '从微信消息识别简报主题、时间范围和输出格式'],
                    ['资料采集', '检索官方文档、技术博客和可信新闻源，过滤重复内容'],
                    ['模型摘要', '按影响力、可执行性和风险等级整理成短摘要'],
                    ['人工确认', '发送前保留确认节点，避免未经审核自动群发']
                ],
                output: '已生成 5 条高优先级摘要、3 条配置建议和 1 条待人工确认事项，可直接推送到微信。',
                route: '微信 → Gateway → Web/Search → Model',
                automation: '半自动，关键发送前确认',
                status: '适合日常信息简报'
            },
            knowledge: {
                title: '知识库问答工作流',
                command: '微信：根据我的配置文档，说明 OpenClaw Gateway 连接模型失败时怎么排查。',
                steps: [
                    ['意图识别', '判断问题属于配置排障，而不是普通闲聊'],
                    ['知识检索', '检索安装文档、模型配置、日志说明和历史处理记录'],
                    ['引用整合', '保留关键来源，优先输出可操作步骤'],
                    ['结果返回', '按“先检查网关，再检查模型，再检查通道”的顺序回复']
                ],
                output: '已生成一份 6 步排障清单，包含命令、预期结果和异常分支处理方式。',
                route: '微信 → Gateway → Knowledge → Model',
                automation: '自动检索，回复可人工复核',
                status: '适合个人资料库和团队手册'
            },
            stock: {
                title: '市场复盘工作流',
                command: '微信：18:00 汇总跌幅、成交量、涨停板块、量价同步和缩量预警。',
                steps: [
                    ['任务调度', '按交易日和固定时间启动，非交易日自动标记跳过'],
                    ['行情采集', '对接可用行情源，设置超时和备用源，避免单接口卡死'],
                    ['板块归因', '聚合跌幅、成交量、涨停数量和连续量价变化'],
                    ['预警输出', '对突然缩量、异常放量和接口失败分别给出提示']
                ],
                output: '已生成市场复盘模板。真实部署时建议为东财接口增加超时、重试和备用行情源。',
                route: 'Cron → Gateway → Market APIs → Model',
                automation: '定时执行，异常时主动报警',
                status: '适合每日收盘后复盘'
            }
        };

        function bindRovingTabs(items, panel, prefix) {
            const controls = Array.from(items);
            if (!controls.length) return;

            if (panel) {
                panel.id ||= `${prefix}Panel`;
                panel.setAttribute('role', 'tabpanel');
                panel.setAttribute('tabindex', '0');
            }

            const sync = active => {
                controls.forEach((control, index) => {
                    control.id ||= `${prefix}Tab${index + 1}`;
                    control.tabIndex = control === active ? 0 : -1;
                    if (panel) control.setAttribute('aria-controls', panel.id);
                });
                if (panel && active) panel.setAttribute('aria-labelledby', active.id);
            };

            controls.forEach((control, index) => {
                control.addEventListener('click', () => sync(control));
                control.addEventListener('keydown', event => {
                    let targetIndex = index;
                    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') targetIndex = (index + 1) % controls.length;
                    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') targetIndex = (index - 1 + controls.length) % controls.length;
                    else if (event.key === 'Home') targetIndex = 0;
                    else if (event.key === 'End') targetIndex = controls.length - 1;
                    else return;

                    event.preventDefault();
                    controls[targetIndex].click();
                    controls[targetIndex].focus();
                });
            });

            sync(controls.find(control => control.getAttribute('aria-selected') === 'true') || controls[0]);
        }

        const tabs = document.querySelectorAll('.workflow-tab');
        const title = document.getElementById('workflowTitle');
        const command = document.getElementById('workflowCommand');
        const steps = document.getElementById('workflowSteps');
        const output = document.getElementById('workflowOutput');
        const metricRoute = document.getElementById('metricRoute');
        const metricAutomation = document.getElementById('metricAutomation');
        const metricStatus = document.getElementById('metricStatus');

        function renderFlow(key) {
            const flow = flows[key] || flows.briefing;
            if (!title || !command || !steps || !output) return;

            title.textContent = flow.title;
            command.textContent = flow.command;
            output.textContent = flow.output;
            if (metricRoute) metricRoute.textContent = flow.route;
            if (metricAutomation) metricAutomation.textContent = flow.automation;
            if (metricStatus) metricStatus.textContent = flow.status;

            steps.innerHTML = '';
            flow.steps.forEach((step, index) => {
                const item = document.createElement('div');
                item.className = 'workflow-step';
                item.style.animationDelay = `${index * 90}ms`;
                item.innerHTML = `
                    <span class="workflow-step-index">${String(index + 1).padStart(2, '0')}</span>
                    <div>
                        <strong>${step[0]}</strong>
                        <span>${step[1]}</span>
                    </div>
                    <span class="workflow-step-state">ready</span>
                `;
                steps.appendChild(item);
            });

            window.FaroAIGsap?.animateWorkflow?.();
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(item => {
                    item.classList.remove('is-active');
                    item.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('is-active');
                tab.setAttribute('aria-selected', 'true');
                renderFlow(tab.dataset.flow);
            });
        });

        bindRovingTabs(tabs, document.querySelector('.workflow-stage'), 'workflow');
        renderFlow('briefing');

        const commandDeck = {
            wechat: {
                title: '微信机器人任务舱',
                risk: 'Human confirm',
                line: '用户在微信发来问题，Gateway 识别意图后调用本地模型生成回复。',
                nodes: [
                    ['IN', '微信消息接收'],
                    ['ROUTE', '意图与权限判断'],
                    ['MODEL', 'Ollama / OpenAI 生成'],
                    ['OUT', '回复草稿确认']
                ],
                tools: 'Weixin → Gateway → Ollama → Reply',
                output: '回复草稿 + 发送前确认',
                boundary: '涉及敏感操作时人工确认'
            },
            research: {
                title: '资料研究任务舱',
                risk: 'Cited output',
                line: '输入研究主题后，按来源可信度筛选资料，形成带引用的中文摘要。',
                nodes: [
                    ['QUERY', '拆解研究问题'],
                    ['SEARCH', '搜索与去重'],
                    ['READ', '提取关键段落'],
                    ['WRITE', '生成摘要与引用']
                ],
                tools: 'Search → Extract → Rank → Summary',
                output: '中文摘要 + 来源清单',
                boundary: '实时事实需标注来源和日期'
            },
            market: {
                title: '市场监控任务舱',
                risk: 'Timed alert',
                line: '按交易日触发复盘任务，统计跌幅、成交量、涨停板块与缩量预警。',
                nodes: [
                    ['CRON', '18:00 定时触发'],
                    ['FETCH', '行情源采集'],
                    ['GROUP', '板块归因'],
                    ['ALERT', '异常预警推送']
                ],
                tools: 'Cron → Market APIs → Model → Weixin',
                output: '复盘报告 + 异常告警',
                boundary: '行情接口失败时进入降级提示'
            },
            ops: {
                title: '运维排障任务舱',
                risk: 'Live check',
                line: '从 Gateway 健康、插件状态、模型响应和消息投递四层定位故障。',
                nodes: [
                    ['HEALTH', 'Gateway 探针'],
                    ['PLUGIN', '微信插件检查'],
                    ['MODEL', '模型调用测试'],
                    ['TRACE', '链路日志定位']
                ],
                tools: 'Health → Plugin → Model → Trace',
                output: '排障清单 + 修复建议',
                boundary: '不自动重置配置，先给出确认项'
            }
        };

        const commandChips = document.querySelectorAll('.command-chip');
        const commandTitle = document.getElementById('commandTitle');
        const commandRisk = document.getElementById('commandRisk');
        const commandLine = document.getElementById('commandLine');
        const commandPipeline = document.getElementById('commandPipeline');
        const commandTools = document.getElementById('commandTools');
        const commandOutput = document.getElementById('commandOutput');
        const commandBoundary = document.getElementById('commandBoundary');

        function renderCommandDeck(key) {
            const item = commandDeck[key] || commandDeck.weixin;
            if (!commandTitle || !commandRisk || !commandLine || !commandPipeline) return;

            commandTitle.textContent = item.title;
            commandRisk.textContent = item.risk;
            commandLine.textContent = item.line;
            if (commandTools) commandTools.textContent = item.tools;
            if (commandOutput) commandOutput.textContent = item.output;
            if (commandBoundary) commandBoundary.textContent = item.boundary;

            commandPipeline.innerHTML = '';
            item.nodes.forEach((node, index) => {
                const nodeEl = document.createElement('div');
                nodeEl.className = 'command-node';
                nodeEl.style.animationDelay = `${index * 80}ms`;
                nodeEl.innerHTML = `<small>${node[0]}</small><strong>${node[1]}</strong>`;
                commandPipeline.appendChild(nodeEl);
            });

            window.FaroAIGsap?.animateCommandDeck?.();
        }

        commandChips.forEach(chip => {
            chip.addEventListener('click', () => {
                commandChips.forEach(item => {
                    item.classList.remove('is-active');
                    item.setAttribute('aria-selected', 'false');
                });
                chip.classList.add('is-active');
                chip.setAttribute('aria-selected', 'true');
                renderCommandDeck(chip.dataset.command);
            });
        });

        bindRovingTabs(commandChips, document.querySelector('.command-holo'), 'command');
        renderCommandDeck('wechat');

        const demoButton = document.getElementById('workflowDemoButton');
        const lab = document.getElementById('workflow-lab');
        demoButton?.addEventListener('click', () => {
            if (document.body.dataset.homeView === 'focus') {
                document.querySelector('[data-home-view-button="full"]')?.click();
            }
            window.requestAnimationFrame(() => {
                lab?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });

        const configState = {
            channel: 'wechat',
            model: 'local',
            guard: 'review'
        };

        const configData = {
            channel: {
                wechat: {
                    label: '微信入口',
                    route: 'Weixin',
                    summary: '微信负责日常入口，适合把消息、提醒、简报和确认动作放在同一个会话里。',
                    checks: ['确认 openclaw-weixin 插件为 enabled / running', '为外发消息设置人工确认或白名单规则'],
                    availability: 92,
                    cost: 68
                },
                web: {
                    label: '网页工作台',
                    route: 'Web UI',
                    summary: '网页负责公开展示、文档检索和配置说明，适合把能力边界讲清楚。',
                    checks: ['确认站内搜索、文档入口和联系表单路径可访问', '未接入后端的按钮必须明确提示状态'],
                    availability: 88,
                    cost: 56
                },
                cli: {
                    label: 'CLI / Cron',
                    route: 'CLI Cron',
                    summary: 'CLI 和定时任务适合批处理、日报、巡检和固定时间触发的工作流。',
                    checks: ['给 cron 任务设置超时、重试和失败通知', '为外部接口准备备用源或降级提示'],
                    availability: 84,
                    cost: 72
                }
            },
            model: {
                local: {
                    label: '本地模型',
                    route: 'Local Model',
                    summary: '本地模型优先保护数据边界，也更适合长期沉淀个人知识和内部流程。',
                    checks: ['验证 Ollama provider 与默认模型可正常回复', '保留模型质量、速度和内存占用的复测记录'],
                    availability: 86,
                    cost: 74
                },
                hybrid: {
                    label: '混合模型',
                    route: 'Hybrid Model',
                    summary: '混合策略把常规任务留在本地，把高难度推理、长上下文或联网能力交给云端。',
                    checks: ['区分本地任务和云端任务的路由条件', '云端调用需记录模型、费用和敏感信息边界'],
                    availability: 90,
                    cost: 82
                },
                cloud: {
                    label: '云端模型',
                    route: 'Cloud API',
                    summary: '云端模型适合追求兼容性、速度和复杂能力，但必须把 API 密钥、授权和费用控制做扎实。',
                    checks: ['确认 API token 只放在后端或 Cloudflare 环境变量', '为失败、限流和费用异常设置降级提示'],
                    availability: 94,
                    cost: 62
                }
            },
            guard: {
                review: {
                    label: '发送前确认',
                    route: 'Confirm',
                    summary: '关键输出先生成草稿，再由人工确认，适合个人工作流和敏感内容。',
                    checks: ['给“发送、转发、删除、改配置”等动作加确认门槛', '页面文案避免暗示未接入能力已经全自动运行'],
                    safety: 92
                },
                auto: {
                    label: '低风险自动',
                    route: 'Auto Safe',
                    summary: '低风险、可回滚、白名单内的任务可以自动执行，高风险动作仍需确认。',
                    checks: ['建立任务白名单和黑名单', '自动任务必须写入日志并提供失败通知'],
                    safety: 78
                },
                audit: {
                    label: '审计优先',
                    route: 'Audit Log',
                    summary: '优先记录输入、工具调用、模型输出和人工确认，适合多人协作或管理场景。',
                    checks: ['记录任务来源、触发人、工具输出和最终动作', '对配置变更和外部发送保留可回放记录'],
                    safety: 96
                }
            }
        };

        const configOptions = document.querySelectorAll('.config-option[data-config-option]');
        const configTitle = document.getElementById('configTitle');
        const configSummary = document.getElementById('configSummary');
        const configScore = document.getElementById('configScore');
        const configRouteChannel = document.getElementById('configRouteChannel');
        const configRouteModel = document.getElementById('configRouteModel');
        const configRouteGuard = document.getElementById('configRouteGuard');
        const configAvailability = document.getElementById('configAvailability');
        const configCost = document.getElementById('configCost');
        const configBoundary = document.getElementById('configBoundary');
        const configChecklist = document.getElementById('configChecklist');

        function grade(value, type) {
            if (type === 'cost') {
                if (value >= 78) return '较高';
                if (value >= 66) return '中';
                return '低';
            }
            if (value >= 92) return '强';
            if (value >= 86) return '高';
            if (value >= 78) return '中高';
            return '中';
        }

        function renderConfig() {
            const channel = configData.channel[configState.channel];
            const model = configData.model[configState.model];
            const guard = configData.guard[configState.guard];
            if (!channel || !model || !guard) return;

            const fit = Math.round((channel.availability + model.availability + guard.safety) / 3);
            const cost = Math.round((channel.cost + model.cost) / 2);
            const titleText = `${channel.label} + ${model.label} + ${guard.label}`;
            const summaryText = `${channel.summary}${model.summary}${guard.summary}`;
            const checks = [
                ...channel.checks,
                ...model.checks,
                ...guard.checks
            ].slice(0, 5);

            if (configTitle) configTitle.textContent = titleText;
            if (configSummary) configSummary.textContent = summaryText;
            if (configScore) configScore.textContent = `Fit ${fit}%`;
            if (configRouteChannel) configRouteChannel.textContent = channel.route;
            if (configRouteModel) configRouteModel.textContent = model.route;
            if (configRouteGuard) configRouteGuard.textContent = guard.route;
            if (configAvailability) configAvailability.textContent = grade(Math.round((channel.availability + model.availability) / 2));
            if (configCost) configCost.textContent = grade(cost, 'cost');
            if (configBoundary) configBoundary.textContent = grade(guard.safety);

            if (configChecklist) {
                configChecklist.innerHTML = '';
                checks.forEach((text, index) => {
                    const item = document.createElement('li');
                    item.textContent = text;
                    item.style.animationDelay = `${index * 60}ms`;
                    configChecklist.appendChild(item);
                });
            }

            window.FaroAIGsap?.animateConfig?.();
        }

        configOptions.forEach(option => {
            option.addEventListener('click', () => {
                const group = option.dataset.configOption;
                const value = option.dataset.value;
                if (!group || !value) return;
                configState[group] = value;
                document.querySelectorAll(`.config-option[data-config-option="${group}"]`).forEach(item => {
                    const isActive = item === option;
                    item.classList.toggle('is-active', isActive);
                    item.setAttribute('aria-pressed', String(isActive));
                });
                renderConfig();
            });
        });

        renderConfig();

        const matrixItems = {
            wechat: {
                title: '微信入口层',
                score: 'Ready 92%',
                description: '把微信消息变成可路由任务，区分闲聊、资料查询、自动化触发和需要人工确认的请求。',
                bars: [94, 80, 88],
                route: 'Weixin → Gateway → Model → Reply',
                boundary: '敏感回复发送前确认',
                handoff: '人工复核 / 自动草稿'
            },
            knowledge: {
                title: '知识检索层',
                score: 'Indexed 84%',
                description: '把博客、文档、配置记录和个人知识库接进统一检索路径，回答时保留来源、时间和不确定性边界。',
                bars: [84, 72, 82],
                route: 'Query → Search → Extract → Cite',
                boundary: '实时事实标注来源日期',
                handoff: '引用校对 / 摘要输出'
            },
            automation: {
                title: '自动任务层',
                score: 'Flow 76%',
                description: '把日报、市场复盘、邮件摘要和运维检查做成可复用任务，但关键发送和危险动作仍保留确认。',
                bars: [80, 76, 88],
                route: 'Cron → Toolchain → Model → Weixin',
                boundary: '失败降级和超时中断',
                handoff: '定时运行 / 异常提醒'
            },
            safety: {
                title: '安全审计层',
                score: 'Guard 88%',
                description: '对外部输入、工具输出、消息投递和配置修改分层隔离，危险动作必须经过人工确认或显式授权。',
                bars: [88, 72, 90],
                route: 'Input → Policy → Confirm → Trace',
                boundary: '配置修改需显式授权',
                handoff: '审计记录 / 人工放行'
            }
        };

        const matrixShell = document.querySelector('.agent-matrix-shell');
        const matrixChips = document.querySelectorAll('.matrix-chip');
        const matrixNodes = document.querySelectorAll('.matrix-node[data-node]');
        const matrixTitle = document.getElementById('matrixTitle');
        const matrixScore = document.getElementById('matrixScore');
        const matrixDescription = document.getElementById('matrixDescription');
        const matrixRoute = document.getElementById('matrixRoute');
        const matrixBoundary = document.getElementById('matrixBoundary');
        const matrixHandoff = document.getElementById('matrixHandoff');
        const matrixBars = [
            document.getElementById('matrixBarAvailability'),
            document.getElementById('matrixBarAutomation'),
            document.getElementById('matrixBarSafety')
        ];

        function renderMatrix(key) {
            const item = matrixItems[key] || matrixItems.weixin;
            if (matrixTitle) matrixTitle.textContent = item.title;
            if (matrixScore) matrixScore.textContent = item.score;
            if (matrixDescription) matrixDescription.textContent = item.description;
            if (matrixRoute) matrixRoute.textContent = item.route;
            if (matrixBoundary) matrixBoundary.textContent = item.boundary;
            if (matrixHandoff) matrixHandoff.textContent = item.handoff;
            if (matrixShell) matrixShell.dataset.active = key;
            matrixNodes.forEach(node => {
                node.classList.toggle('is-active', node.dataset.node === key);
            });
            matrixBars.forEach((bar, index) => {
                if (bar) bar.style.width = `${item.bars[index]}%`;
            });
            window.FaroAIGsap?.animateMatrix?.();
        }

        matrixChips.forEach(chip => {
            chip.addEventListener('click', () => {
                matrixChips.forEach(item => {
                    item.classList.remove('is-active');
                    item.setAttribute('aria-selected', 'false');
                });
                chip.classList.add('is-active');
                chip.setAttribute('aria-selected', 'true');
                renderMatrix(chip.dataset.matrix);
            });
        });

        bindRovingTabs(matrixChips, document.querySelector('.matrix-panel'), 'matrix');
        renderMatrix('wechat');
    });
})();

/* ─────────── 首页 GSAP 动效增强：入场、滚动揭示、面板切换 ─────────── */
(function bindGsapHomepageAnimations() {
    const animationBase = new URL('assets/vendor/gsap/3.12.5/', document.currentScript.src);

    function loadAnimationScript(filename) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = new URL(filename, animationBase).href;
            // Dynamic scripts download together, execute in order, and do not hold up DOMContentLoaded.
            script.async = false;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(async () => {
        const connection = navigator.connection;

        window.FaroAIGsap = {
            animateWorkflow() {},
            animateCommandDeck() {},
            animateMatrix() {},
            animateConfig() {}
        };

        if (!document.querySelector('.hero')) return;

        try {
            await Promise.all([
                loadAnimationScript('gsap.min.js'),
                loadAnimationScript('ScrollTrigger.min.js')
            ]);
        } catch (error) {
            // Animation is optional; navigation and all panels remain usable without these files.
            return;
        }
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap) return;

        if (ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);
        }

        let media;
        let savedDataPreference;
        function syncAnimations() {
            const saveData = connection?.saveData === true;
            if (savedDataPreference === saveData) return;
            savedDataPreference = saveData;
            media?.revert();
            media = null;
            if (saveData) return;

            media = gsap.matchMedia();
            media.add('(prefers-reduced-motion: no-preference)', createAnimations);
        }

        function createAnimations(context) {
            const cleanups = [];
            const intro = document.getElementById('techIntro');
            const introActive = document.body.classList.contains('intro-active') && intro && !intro.inert;

            // Only conceal hero content while the intro still covers it. A slow download or a
            // preference change must never hide content the visitor has already started reading.
            if (introActive) {
                const heroItems = document.querySelectorAll([
                    '.hero-badge',
                    '.hero-title',
                    '.hero-description',
                    '.hero-audience-chip',
                    '.hero-actions .btn',
                    '.proof-item'
                ].join(','));

                const heroTimeline = gsap.timeline({
                    paused: true,
                    defaults: {
                        ease: 'power3.out',
                        clearProps: 'opacity,visibility,transform'
                    }
                });

                if (heroItems.length) {
                    heroTimeline.from(heroItems, {
                        autoAlpha: 0,
                        y: 22,
                        duration: 0.72,
                        stagger: 0.045
                    });
                }

                heroTimeline.from('.dashboard-preview', {
                    autoAlpha: 0,
                    y: 28,
                    scale: 0.985,
                    rotateX: 2.5,
                    duration: 0.78,
                    transformOrigin: '50% 60%'
                }, heroItems.length ? '-=0.34' : 0);

                heroTimeline.from('.visitor-stats, .hero-telemetry', {
                    autoAlpha: 0,
                    y: 14,
                    duration: 0.58,
                    stagger: 0.08
                }, '-=0.38');

                const chartBars = document.querySelectorAll('.preview-chart .chart-bar');
                if (chartBars.length) {
                    heroTimeline.from(chartBars, {
                        scaleY: 0.28,
                        transformOrigin: '50% 100%',
                        duration: 0.9,
                        stagger: 0.06,
                        clearProps: 'transform'
                    }, 0.42);
                }

                const playHero = () => heroTimeline.play();
                if (document.getElementById('techIntro')) {
                    document.addEventListener('faro:intro-dismissed', playHero, { once: true });
                    cleanups.push(() => document.removeEventListener('faro:intro-dismissed', playHero));
                } else {
                    playHero();
                }
            }

            if (ScrollTrigger) {
                gsap.to('.dashboard-preview', {
                    y: -28,
                    rotateZ: -0.8,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hero',
                        start: 'top top',
                        end: 'bottom top',
                        scrub: 0.7
                    }
                });

                const revealItems = gsap.utils.toArray([
                    '.credibility-item',
                    '.fit-card',
                    '.launch-lane',
                    '.ops-copy',
                    '.ops-console',
                    '.command-deck .section-header',
                    '.command-chip',
                    '.command-holo',
                    '.workflow-lab .section-header',
                    '.workflow-controls',
                    '.workflow-stage',
                    '.workflow-metrics',
                    '.mission-card',
                    '.config-lab .section-header',
                    '.config-group',
                    '.config-output',
                    '.agent-matrix .section-header',
                    '.matrix-orb',
                    '.matrix-panel',
                    '.feature-card',
                    '.quickstart-step',
                    '.status-card',
                    '.use-case-card',
                    '.blog-preview-card',
                    '.team-card'
                ].join(','));

                context.add('reveal', batch => {
                    gsap.fromTo(batch, {
                        autoAlpha: 0,
                        y: 28
                    }, {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.68,
                        stagger: 0.06,
                        clearProps: 'opacity,visibility,transform'
                    });
                });
                ScrollTrigger.batch(revealItems.filter(item => !item.getClientRects().length || item.getBoundingClientRect().top >= window.innerHeight * 0.86), {
                    start: 'top 86%',
                    once: true,
                    onEnter: context.reveal
                });

                const orbit = gsap.to('.holo-orbit span', {
                    rotate: 360,
                    duration: 18,
                    repeat: -1,
                    paused: true,
                    ease: 'none',
                    transformOrigin: '50% 50%',
                    stagger: 1.2
                });
                const holo = document.querySelector('.command-holo');
                let holoVisible = !('IntersectionObserver' in window);
                const syncOrbit = () => orbit.paused(document.hidden || !holoVisible);
                document.addEventListener('visibilitychange', syncOrbit);
                cleanups.push(() => document.removeEventListener('visibilitychange', syncOrbit));
                if (holo && 'IntersectionObserver' in window) {
                    const observer = new IntersectionObserver(entries => {
                        holoVisible = entries.some(entry => entry.isIntersecting);
                        syncOrbit();
                    });
                    observer.observe(holo);
                    cleanups.push(() => observer.disconnect());
                }
                syncOrbit();
            }

            context.add('lift', (element, lifted) => {
                gsap.to(element, { y: lifted ? -4 : 0, scale: lifted ? 1.012 : 1,
                    duration: lifted ? 0.28 : 0.32, ease: 'power3.out', overwrite: 'auto' });
            });
            function addPointerLift(selector) {
                gsap.utils.toArray(selector).forEach(element => {
                    const enter = event => { if (event.pointerType === 'mouse') context.lift(element, true); };
                    const leave = () => context.lift(element, false);
                    element.addEventListener('pointerenter', enter);
                    element.addEventListener('pointerleave', leave);
                    cleanups.push(() => {
                        element.removeEventListener('pointerenter', enter);
                        element.removeEventListener('pointerleave', leave);
                    });
                });
            }

            addPointerLift('.hero-actions .btn, .command-chip, .workflow-tab, .skill-card, .config-option, .matrix-chip, .matrix-mini-grid article, .feature-card, .blog-preview-card');

            context.add('animateWorkflow', () => {
                gsap.fromTo('.workflow-step', {
                    autoAlpha: 0,
                    x: -18
                }, {
                    autoAlpha: 1,
                    x: 0,
                    duration: 0.42,
                    stagger: 0.055,
                    clearProps: 'opacity,visibility,transform'
                });
                gsap.fromTo('.workflow-output', {
                    autoAlpha: 0.62,
                    y: 8
                }, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.4,
                    clearProps: 'opacity,visibility,transform'
                });
            });

            context.add('animateCommandDeck', () => {
                gsap.fromTo('.command-node', {
                    autoAlpha: 0,
                    y: 12,
                    scale: 0.96
                }, {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.38,
                    stagger: 0.05,
                    clearProps: 'opacity,visibility,transform'
                });
                gsap.fromTo('.command-output-grid article', {
                    autoAlpha: 0.58,
                    y: 8
                }, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.42,
                    stagger: 0.045,
                    clearProps: 'opacity,visibility,transform'
                });
            });

            context.add('animateMatrix', () => {
                gsap.fromTo('.matrix-panel p, .matrix-bar, .matrix-panel-header em, .matrix-mini-grid article', {
                    autoAlpha: 0.62,
                    y: 8
                }, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.36,
                    stagger: 0.045,
                    clearProps: 'opacity,visibility,transform'
                });
            });

            context.add('animateConfig', () => {
                gsap.fromTo('.config-recommendation, .config-kpi-grid article, .config-checklist li', {
                    autoAlpha: 0.58,
                    y: 8
                }, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.36,
                    stagger: 0.045,
                    clearProps: 'opacity,visibility,transform'
                });
            });

            const methods = ['animateWorkflow', 'animateCommandDeck', 'animateMatrix', 'animateConfig'];
            methods.forEach(name => { window.FaroAIGsap[name] = context[name]; });

            if (introActive) {
                window.FaroAIGsap.animateWorkflow();
                window.FaroAIGsap.animateCommandDeck();
                window.FaroAIGsap.animateMatrix();
                window.FaroAIGsap.animateConfig();
            }
            return () => {
                cleanups.forEach(cleanup => cleanup());
                methods.forEach(name => { window.FaroAIGsap[name] = () => {}; });
            };
        }
        connection?.addEventListener('change', syncAnimations);
        syncAnimations();
    });
})();

/* ─────────── 首页浏览密度：核心路径 / 完整系统 ─────────── */
(function bindHomeViewMode() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(() => {
        const buttons = Array.from(document.querySelectorAll('[data-home-view-button]'));
        const status = document.getElementById('homeViewStatus');
        if (!buttons.length || !status) return;

        const storageKey = 'faroai.home.view';
        const viewLabels = {
            focus: '核心路径 · 9 个模块',
            full: '完整系统 · 16 个模块'
        };

        function hasAdvancedHashTarget() {
            if (!window.location.hash) return false;
            try {
                const id = decodeURIComponent(window.location.hash.slice(1));
                const target = document.getElementById(id);
                return Boolean(target?.closest('[data-home-view="advanced"]'));
            } catch (error) {
                return false;
            }
        }

        function readSavedView() {
            try {
                const saved = window.localStorage.getItem(storageKey);
                return saved === 'full' ? 'full' : 'focus';
            } catch (error) {
                return 'focus';
            }
        }

        function saveView(view) {
            try {
                window.localStorage.setItem(storageKey, view);
            } catch (error) {
                // Storage may be unavailable in strict privacy modes.
            }
        }

        function applyView(view, persist = true) {
            const nextView = view === 'full' ? 'full' : 'focus';
            document.body.dataset.homeView = nextView;
            status.textContent = viewLabels[nextView];

            buttons.forEach(button => {
                const isActive = button.dataset.homeViewButton === nextView;
                button.classList.toggle('is-active', isActive);
                button.setAttribute('aria-pressed', String(isActive));
            });

            if (persist) saveView(nextView);

            window.requestAnimationFrame(() => {
                window.ScrollTrigger?.refresh?.();
                window.dispatchEvent(new Event('resize'));
            });
        }

        buttons.forEach(button => {
            button.addEventListener('click', () => applyView(button.dataset.homeViewButton));
        });

        window.addEventListener('hashchange', () => {
            if (hasAdvancedHashTarget()) applyView('full');
        });

        applyView(hasAdvancedHashTarget() ? 'full' : readSavedView(), false);
    });
})();

/* ─────────── 首页快速导航：滚动位置高亮 ─────────── */
(function bindSectionRail() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(() => {
        const rail = document.querySelector('.section-rail');
        if (!rail) return;

        const links = Array.from(rail.querySelectorAll('a[href^="#"]'));
        const targets = links
            .map(link => document.querySelector(link.getAttribute('href')))
            .filter(Boolean);

        if (!links.length || !targets.length) return;

        function updateRailVisibility() {
            rail.classList.toggle('is-visible', window.scrollY > 280);
        }

        function setActive(id) {
            links.forEach(link => {
                const isActive = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('is-active', isActive);
                if (isActive) {
                    link.setAttribute('aria-current', 'true');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        window.addEventListener('scroll', updateRailVisibility, { passive: true });
        updateRailVisibility();

        if (!('IntersectionObserver' in window)) {
            const updateByScroll = () => {
                const current = targets
                    .map(target => ({ target, top: Math.abs(target.getBoundingClientRect().top - 110) }))
                    .sort((a, b) => a.top - b.top)[0]?.target;
                if (current?.id) setActive(current.id);
            };
            window.addEventListener('scroll', updateByScroll, { passive: true });
            updateByScroll();
            return;
        }

        const observer = new IntersectionObserver(entries => {
            const visible = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (visible?.target?.id) {
                setActive(visible.target.id);
            }
        }, {
            rootMargin: '-42% 0px -48% 0px',
            threshold: [0.01, 0.18, 0.36]
        });

        targets.forEach(target => observer.observe(target));
    });
})();

/* ─────────── 快速开始：命令复制 ─────────── */
(function bindCommandCopy() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    function fallbackCopy(value) {
        const input = document.createElement('textarea');
        input.value = value;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.left = '-9999px';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand('copy');
        input.remove();
        return copied;
    }

    onReady(() => {
        const status = document.getElementById('copyCommandStatus');
        document.querySelectorAll('.copy-command').forEach(button => {
            button.addEventListener('click', async () => {
                const value = button.dataset.copy || '';
                if (!value) return;

                const original = button.textContent;
                let copied = false;
                try {
                    if (navigator.clipboard?.writeText) {
                        await navigator.clipboard.writeText(value);
                        copied = true;
                    } else {
                        copied = fallbackCopy(value);
                    }
                } catch (error) {
                    try {
                        copied = fallbackCopy(value);
                    } catch (fallbackError) {
                        copied = false;
                    }
                }

                button.textContent = copied ? '已复制' : '复制失败';
                button.classList.toggle('is-copied', copied);
                if (status) {
                    status.textContent = copied
                        ? `已复制命令：${value}`
                        : '复制失败，请手动选择命令文本。';
                }

                window.setTimeout(() => {
                    button.textContent = original;
                    button.classList.remove('is-copied');
                    if (status) {
                        status.textContent = '先确认网关可访问，再接入模型和微信通道。命令以你本机实际配置为准。';
                    }
                }, 2200);
            });
        });
    });
})();

/* ─────────── 全站高级 hover 光标反馈 ─────────── */
(function bindSurfaceSpotlight() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(() => {
        const targets = document.querySelectorAll([
            '.credibility-item',
            '.fit-card',
            '.launch-lane',
            '.ops-status-card',
            '.command-chip',
            '.workflow-tab',
            '.metric-card',
            '.mission-card',
            '.skill-card',
            '.skill-flow-step',
            '.config-option',
            '.feature-card',
            '.quickstart-step',
            '.status-card',
            '.use-case-card',
            '.blog-preview-card',
            '.team-card'
        ].join(','));

        targets.forEach(target => {
            target.classList.add('surface-spotlight');
            target.addEventListener('pointermove', event => {
                const rect = target.getBoundingClientRect();
                target.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
                target.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
            });
        });
    });
})();

/* ─────────── 每次进入首页播放技术流开场动画 ─────────── */
(function bindTechIntro() {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
            return;
        }
        callback();
    }

    onReady(() => {
        const intro = document.getElementById('techIntro');
        if (!intro) return;

        const skipButton = document.getElementById('techIntroSkip');
        const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const connection = navigator.connection;
        const compactViewport = window.matchMedia?.('(max-width: 768px)').matches;
        let closeTimer;

        function shouldSkipIntroForInternalHomeClick() {
            const navigation = performance.getEntriesByType?.('navigation')?.[0];
            const isReload = navigation?.type === 'reload';
            if (isReload) return false;
            if (!document.referrer) return false;

            try {
                const referrer = new URL(document.referrer);
                return referrer.origin === window.location.origin;
            } catch (error) {
                return false;
            }
        }

        function removeIntro() {
            if (intro.parentNode) {
                window.clearTimeout(closeTimer);
                if (intro.contains(document.activeElement)) focusMain();
                document.body.classList.remove('intro-active');
                intro.parentNode.removeChild(intro);
                document.removeEventListener('keydown', handleIntroKey);
                motionPreference.removeEventListener('change', handlePreferenceChange);
                connection?.removeEventListener('change', handlePreferenceChange);
                document.dispatchEvent(new Event('faro:intro-dismissed'));
            }
        }

        function focusMain() {
            const main = document.getElementById('main');
            main?.setAttribute('tabindex', '-1');
            main?.focus({ preventScroll: true });
        }

        function handlePreferenceChange() {
            if (motionPreference.matches || connection?.saveData === true) removeIntro();
        }

        function handleIntroKey(event) {
            if (event.key === 'Escape' || event.key === 'Tab') closeIntro();
        }

        function closeIntro() {
            if (!intro.classList.contains('is-visible')) return;
            const hadFocus = intro.contains(document.activeElement);
            window.clearTimeout(closeTimer);
            intro.classList.add('is-closing');
            intro.classList.remove('is-visible');
            intro.setAttribute('aria-hidden', 'true');
            intro.inert = true;
            document.body.classList.remove('intro-active');
            if (hadFocus) focusMain();
            window.setTimeout(removeIntro, 420);
        }

        const hasSectionTarget = window.location.hash.length > 1;
        if (hasSectionTarget || motionPreference.matches || connection?.saveData === true || shouldSkipIntroForInternalHomeClick()) {
            removeIntro();
            return;
        }

        const introDuration = compactViewport ? 3600 : 4200;
        intro.style.setProperty('--intro-progress-duration', `${Math.max(650, introDuration - 520)}ms`);

        document.body.classList.add('intro-active');
        intro.setAttribute('aria-hidden', 'false');
        window.requestAnimationFrame(() => intro.classList.add('is-visible'));
        closeTimer = window.setTimeout(closeIntro, introDuration);

        skipButton?.addEventListener('click', closeIntro);
        document.addEventListener('keydown', handleIntroKey);
        motionPreference.addEventListener('change', handlePreferenceChange);
        connection?.addEventListener('change', handlePreferenceChange);
    });
})();
