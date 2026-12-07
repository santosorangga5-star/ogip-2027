<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#081222">
    <meta name="format-detection" content="telephone=no">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'OGIP 2027 — 19th Oil & Gas Intellectual Parade')</title>
    <meta name="description" content="19th Oil & Gas Intellectual Parade — Rise Beyond. Diselenggarakan oleh HMTM Teknik Perminyakan UPN Veteran Yogyakarta.">
    <meta property="og:title" content="OGIP 2027 — 19th Oil & Gas Intellectual Parade">
    <meta property="og:description" content="Empowering future energy engineers to rise beyond boundaries and drive resilient, sustainable energy development.">
    <meta property="og:type" content="website">

    <link rel="stylesheet" href="https://db.onlinewebfonts.com/c/5ac3fe7c6abd2f62067f266d89671492?family=HelveticaNowDisplay-Medium">
    <link rel="stylesheet" href="https://db.onlinewebfonts.com/c/1aa3377e489837a26d019bba501e779d?family=HelveticaNowDisplayW01-Rg">

    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        if (typeof tailwind !== 'undefined') {
            tailwind.config = {
                theme: {
                    extend: {
                        colors: {
                            sand: {
                                DEFAULT: 'rgba(12, 20, 34, 0.45)',
                                panel: 'rgba(15, 25, 42, 0.56)',
                                card: 'rgba(255, 255, 255, 0.11)',
                                input: 'rgba(255, 255, 255, 0.14)',
                            },
                            navy: {
                                DEFAULT: '#FFFFFF',
                                border: 'rgba(255, 255, 255, 0.34)',
                                muted: 'rgba(255, 255, 255, 0.75)',
                            },
                            cobalt: {
                                DEFAULT: '#FFFFFF',
                                hover: '#E2E8F0',
                            },
                            strata: {
                                DEFAULT: 'rgba(255, 255, 255, 0.16)',
                                line: 'rgba(255, 255, 255, 0.35)',
                            }
                        },
                        fontFamily: {
                            sans: ['HelveticaNowDisplayW01-Rg', 'Helvetica Neue', '-apple-system', 'BlinkMacSystemFont', 'Arial', 'sans-serif'],
                            display: ['HelveticaNowDisplay-Medium', 'Helvetica Neue', '-apple-system', 'BlinkMacSystemFont', 'Arial', 'sans-serif'],
                            heading: ['HelveticaNowDisplay-Medium', 'Helvetica Neue', '-apple-system', 'BlinkMacSystemFont', 'Arial', 'sans-serif'],
                            mono: ['ui-monospace', 'SFMono-Regular', 'Cascadia Mono', 'Consolas', 'monospace'],
                        }
                    }
                }
            };
        }
    </script>
    <style>
        :root {
            --font-heading: 'HelveticaNowDisplay-Medium', 'Helvetica Neue', -apple-system, BlinkMacSystemFont, Arial, sans-serif;
            --font-body: 'HelveticaNowDisplayW01-Rg', 'Helvetica Neue', -apple-system, BlinkMacSystemFont, Arial, sans-serif;
        }
        html {
            max-width: 100%;
            overflow-x: clip;
            -webkit-text-size-adjust: 100%;
            text-size-adjust: 100%;
        }
        body {
            max-width: 100%;
            min-height: 100vh;
            min-height: 100dvh;
            background-color: #000000;
            color: #ffffff;
            font-family: var(--font-body);
            overflow-x: clip;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            -webkit-tap-highlight-color: rgba(255, 255, 255, 0.14);
        }
        .font-heading {
            font-family: var(--font-heading);
        }
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        .animate-blink {
            animation: blink 1s step-end infinite;
        }
        @keyframes photo-drift {
            0% { transform: scale(1.06) translate3d(0%, 0%, 0); }
            50% { transform: scale(1.12) translate3d(-1.5%, -0.8%, 0); }
            100% { transform: scale(1.06) translate3d(0%, 0%, 0); }
        }
        .animate-photo-drift {
            animation: photo-drift 22s ease-in-out infinite;
        }
        @keyframes modal-pop {
            0% { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.96); }
            100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }
        .animate-modal-pop {
            animation: modal-pop 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes backdrop-fade {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }
        .animate-backdrop-fade {
            animation: backdrop-fade 0.24s ease-out forwards;
        }
        .popup-reveal {
            transition:
                opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
                transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: opacity, transform;
        }
        .liquid-glass-sheet {
            background: linear-gradient(
                180deg,
                rgba(16, 26, 42, 0.32) 0%,
                rgba(10, 18, 32, 0.54) 100%
            );
            backdrop-filter: blur(16px) saturate(160%);
            -webkit-backdrop-filter: blur(16px) saturate(160%);
            border-top: 1px solid rgba(255, 255, 255, 0.42);
            box-shadow:
                inset 0 1.5px 1px rgba(255, 255, 255, 0.52),
                0 -22px 64px rgba(0, 0, 0, 0.28);
        }
        .liquid-glass-card {
            background: linear-gradient(
                145deg,
                rgba(255, 255, 255, 0.22) 0%,
                rgba(255, 255, 255, 0.08) 50%,
                rgba(255, 255, 255, 0.14) 100%
            );
            background-color: rgba(10, 18, 32, 0.42);
            backdrop-filter: blur(22px) saturate(185%);
            -webkit-backdrop-filter: blur(22px) saturate(185%);
            border: 1px solid rgba(255, 255, 255, 0.36);
            box-shadow:
                inset 0 1.5px 1px rgba(255, 255, 255, 0.58),
                inset 0 -1px 1px rgba(255, 255, 255, 0.16),
                0 14px 36px rgba(0, 0, 0, 0.24);
        }
        @media (hover: hover) {
            .liquid-glass-card-hover:hover {
                background-color: rgba(12, 20, 34, 0.52);
                border-color: rgba(255, 255, 255, 0.58);
                transform: translateY(-4px);
            }
        }
        .liquid-glass-pill {
            background: linear-gradient(
                180deg,
                rgba(255, 255, 255, 0.30) 0%,
                rgba(255, 255, 255, 0.15) 100%
            );
            background-color: rgba(12, 20, 34, 0.22);
            backdrop-filter: blur(18px) saturate(175%);
            -webkit-backdrop-filter: blur(18px) saturate(175%);
            border: 1px solid rgba(255, 255, 255, 0.46);
            box-shadow:
                inset 0 1px 1px rgba(255, 255, 255, 0.68),
                0 6px 20px rgba(0, 0, 0, 0.18);
        }
        .liquid-glass-pill:hover:not(:disabled) {
            background: linear-gradient(
                180deg,
                rgba(255, 255, 255, 0.44) 0%,
                rgba(255, 255, 255, 0.24) 100%
            );
            border-color: rgba(255, 255, 255, 0.78);
        }
        .liquid-glass-nav {
            background: linear-gradient(
                180deg,
                rgba(255, 255, 255, 0.20) 0%,
                rgba(255, 255, 255, 0.09) 100%
            );
            background-color: rgba(10, 18, 32, 0.42);
            backdrop-filter: blur(22px) saturate(180%);
            -webkit-backdrop-filter: blur(22px) saturate(180%);
            border-bottom: 1px solid rgba(255, 255, 255, 0.34);
            box-shadow:
                inset 0 -1px 0 rgba(255, 255, 255, 0.22),
                0 8px 28px rgba(0, 0, 0, 0.22);
        }
        .liquid-glass-text {
            text-shadow: 0 1px 12px rgba(0, 0, 0, 0.36);
        }

        /* Prevent iPhone Safari auto-zoom on focus (font-size >= 16px on mobile) */
        input, select, textarea {
            font-size: 16px;
        }
        option {
            background-color: #0b1322;
            color: #ffffff;
        }
        .derrick-input,
        .liquid-glass-input {
            min-height: 3rem;
            width: 100%;
            max-width: 100%;
            border-radius: 0.875rem;
            border: 1px solid rgba(255, 255, 255, 0.36);
            background-color: rgba(255, 255, 255, 0.14);
            padding: 0.65rem 1rem;
            font-size: 16px;
            line-height: 1.45;
            color: #ffffff;
            appearance: none;
            -webkit-appearance: none;
            transition: border-color 0.2s ease, background-color 0.2s ease;
        }
        .derrick-input::placeholder,
        .liquid-glass-input::placeholder {
            color: rgba(255, 255, 255, 0.56);
        }
        select.derrick-input,
        select.liquid-glass-input {
            appearance: none !important;
            -webkit-appearance: none !important;
            -moz-appearance: none !important;
            background-color: rgba(11, 19, 34, 0.78);
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23FFFFFF' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 0.9rem center;
            padding-right: 2.5rem;
        }
        @media (min-width: 640px) {
            .derrick-input,
            .liquid-glass-input {
                font-size: 0.9375rem;
            }
        }
        .derrick-input:focus,
        .liquid-glass-input:focus {
            outline: none;
            border-color: #ffffff;
            background-color: rgba(255, 255, 255, 0.20);
        }
        .derrick-input:disabled,
        .liquid-glass-input:disabled {
            opacity: 0.6;
        }

        /* Crisp Solid White Primary Pill & Liquid Glass Secondary Pill (Mainframe System) */
        .derrick-pill-primary,
        .mainframe-pill-primary {
            display: inline-flex;
            min-height: 2.75rem;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            border-radius: 9999px;
            border: 1px solid #ffffff;
            background-color: #ffffff;
            padding: 0.5rem 1.45rem;
            font-size: 0.875rem;
            font-weight: 500;
            color: #020617;
            text-align: center;
            touch-action: manipulation;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
            transition: background-color 0.2s ease, transform 0.15s ease;
        }
        .derrick-pill-primary:hover:not(:disabled),
        .mainframe-pill-primary:hover:not(:disabled) {
            background-color: rgba(255, 255, 255, 0.86);
        }
        .derrick-pill-primary:active:not(:disabled),
        .mainframe-pill-primary:active:not(:disabled) {
            transform: scale(0.985);
        }
        .derrick-pill-primary:disabled,
        .mainframe-pill-primary:disabled {
            opacity: 0.45;
            cursor: not-allowed;
        }

        .derrick-pill-outline,
        .mainframe-pill-glass {
            display: inline-flex;
            min-height: 2.75rem;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            border-radius: 9999px;
            border: 1px solid rgba(255, 255, 255, 0.46);
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.14) 100%);
            background-color: rgba(12, 20, 34, 0.22);
            backdrop-filter: blur(18px) saturate(175%);
            -webkit-backdrop-filter: blur(18px) saturate(175%);
            padding: 0.5rem 1.35rem;
            font-size: 0.875rem;
            font-weight: 500;
            color: #ffffff;
            text-align: center;
            touch-action: manipulation;
            transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
        }
        .derrick-pill-outline:hover:not(:disabled),
        .mainframe-pill-glass:hover:not(:disabled) {
            border-color: rgba(255, 255, 255, 0.82);
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.22) 100%);
        }

        .derrick-tile {
            transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, background-color 0.25s ease;
        }
        @media (hover: hover) {
            .derrick-tile:hover {
                transform: translateY(-3px);
                border-color: rgba(255, 255, 255, 0.62);
            }
        }
        @media (prefers-reduced-motion: reduce) {
            .animate-photo-drift,
            .animate-modal-pop,
            .animate-backdrop-fade {
                animation: none;
            }
            .popup-reveal,
            .derrick-tile {
                transition: none;
            }
            .derrick-tile:hover {
                transform: none;
            }
        }
        .safe-bottom {
            padding-bottom: calc(2rem + env(safe-area-inset-bottom, 0px));
        }
    </style>
    @stack('head')
</head>
<body id="top" class="relative flex min-h-screen w-full flex-col overflow-x-clip bg-black text-white selection:bg-white selection:text-slate-950">
    @php $isLanding = View::hasSection('custom_hero'); @endphp

    <a href="#main-content" class="sr-only z-50 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-slate-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Lewati ke konten utama
    </a>

    {{-- Full-Screen Animated WebGL Offshore Oil Rig & Ocean Background (from mainframe.zip) --}}
    <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden bg-black select-none">
        <img src="/assets/aistudio/pexels-jan-rune-smenes-reite-221584-3192669_27d15860.jpg"
             alt=""
             class="animate-photo-drift h-full w-full object-cover object-[53%_center]">
        <canvas id="ogip-webgl-canvas"
                data-show-sky-title="{{ $isLanding ? 'true' : 'false' }}"
                class="fixed inset-0 h-full w-full opacity-0 transition-opacity duration-700"></canvas>
        <div class="fixed inset-0 {{ $isLanding ? 'bg-gradient-to-t from-black/35 via-transparent to-black/20' : 'bg-slate-950/45' }}"></div>
    </div>

    {{-- Fixed Liquid Glass Navbar (matching mainframe.zip Navbar.tsx) --}}
    <header id="ogip-navbar"
            data-always-glass="{{ $isLanding ? 'false' : 'true' }}"
            class="liquid-glass-text fixed top-0 right-0 left-0 z-20 flex w-full items-center justify-between gap-4 px-5 py-4 transition-all duration-300 sm:px-8 sm:py-5 lg:px-12 xl:px-14 {{ $isLanding ? 'border-b border-transparent bg-transparent' : 'liquid-glass-nav' }}">
        <div id="ogip-scroll-progress" aria-hidden="true"
             class="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-white/80 will-change-transform"></div>

        <a href="{{ route('home', [], false) }}" class="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="shrink-0 text-white">
                <path d="M12 2.5C12 2.5 5.5 10.2 5.5 15C5.5 18.5899 8.41015 21.5 12 21.5C15.5899 21.5 18.5 18.5899 18.5 15C18.5 10.2 12 2.5 12 2.5Z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M12 8.5L9.5 17.5M12 8.5L14.5 17.5M10.2 14.5H13.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="font-heading text-[21px] tracking-tight text-white sm:text-[24px]">
                OGIP 2027
            </span>
        </a>

        <nav aria-label="Navigasi utama" class="hidden items-center gap-7 text-[15px] whitespace-nowrap text-white md:flex lg:gap-9 lg:text-[16px]">
            <a href="{{ route('home', [], false) }}" class="transition-opacity hover:opacity-70">Beranda</a>
            <a href="{{ route('home', [], false) }}#competitions" data-scroll-target="competitions" class="transition-opacity hover:opacity-70">Competitions</a>
            <a href="{{ route('home', [], false) }}#events" data-scroll-target="events" class="transition-opacity hover:opacity-70">Events</a>
            <a href="{{ route('home', [], false) }}#timeline" data-scroll-target="timeline" class="transition-opacity hover:opacity-70">Timeline</a>
            <a href="{{ route('home', [], false) }}#faq" data-scroll-target="faq" class="transition-opacity hover:opacity-70">FAQ</a>
        </nav>

        <div class="hidden shrink-0 items-center gap-3 md:flex">
            @auth
                @if(auth()->user()->isAdmin())
                    <a href="{{ route('admin', [], false) }}" class="text-[14px] font-medium text-white underline underline-offset-4 hover:opacity-75">
                        Panitia
                    </a>
                @endif
                <a href="{{ route('dashboard', [], false) }}" class="liquid-glass-pill inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[14px] font-medium whitespace-nowrap text-white transition-all lg:text-[15px]">
                    Dashboard tim
                </a>
                <form method="POST" action="{{ route('logout', [], false) }}" class="inline">
                    @csrf
                    <button type="submit" class="px-2 py-1 text-[14px] text-white/80 transition-colors hover:text-white">
                        Log out
                    </button>
                </form>
            @else
                <a href="{{ route('sign-in', [], false) }}" class="px-2 py-1 text-[14px] text-white/90 transition-opacity hover:opacity-75 lg:text-[15px]">
                    Log in
                </a>
                <a href="{{ route('sign-up', [], false) }}" data-open-dashboard-modal class="liquid-glass-pill inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[14px] font-medium whitespace-nowrap text-white transition-all lg:text-[15px]">
                    Dashboard tim
                </a>
            @endauth
        </div>

        {{-- Animated 3-Bar Mobile Hamburger Button --}}
        <button type="button" id="ogip-mobile-menu-btn"
                aria-label="Buka menu navigasi"
                aria-expanded="false"
                aria-controls="ogip-mobile-drawer"
                class="-mr-2 flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] md:hidden">
            <span id="ogip-bar-1" class="block h-[2px] w-6 bg-white transition-all duration-300"></span>
            <span id="ogip-bar-2" class="block h-[2px] w-6 bg-white transition-all duration-300"></span>
            <span id="ogip-bar-3" class="block h-[2px] w-6 bg-white transition-all duration-300"></span>
        </button>
    </header>

    {{-- Full-Screen Frosted Mobile Navigation Overlay (matching mainframe.zip) --}}
    <div id="ogip-mobile-drawer"
         aria-hidden="true"
         class="liquid-glass-text pointer-events-none fixed inset-0 z-[19] flex flex-col items-start justify-center gap-8 bg-slate-950/65 px-8 opacity-0 backdrop-blur-2xl backdrop-saturate-150 transition-opacity duration-300 md:hidden">
        <nav aria-label="Navigasi seluler" class="flex flex-col items-start gap-6">
            <a href="{{ route('home', [], false) }}" class="text-[28px] font-medium text-white transition-opacity hover:opacity-70">Beranda</a>
            <a href="{{ route('home', [], false) }}#competitions" data-scroll-target="competitions" class="text-[28px] font-medium text-white transition-opacity hover:opacity-70">Competitions</a>
            <a href="{{ route('home', [], false) }}#events" data-scroll-target="events" class="text-[28px] font-medium text-white transition-opacity hover:opacity-70">Events</a>
            <a href="{{ route('home', [], false) }}#timeline" data-scroll-target="timeline" class="text-[28px] font-medium text-white transition-opacity hover:opacity-70">Timeline</a>
            <a href="{{ route('home', [], false) }}#faq" data-scroll-target="faq" class="text-[28px] font-medium text-white transition-opacity hover:opacity-70">FAQ</a>

            @auth
                @if(auth()->user()->isAdmin())
                    <a href="{{ route('admin', [], false) }}" class="text-[24px] font-medium text-white underline underline-offset-4 hover:opacity-70">Panel Panitia</a>
                @endif
                <a href="{{ route('dashboard', [], false) }}" class="text-[28px] font-medium text-white underline underline-offset-4 hover:opacity-70">Dashboard tim</a>
                <form method="POST" action="{{ route('logout', [], false) }}">
                    @csrf
                    <button type="submit" class="text-[20px] font-medium text-white/75 hover:text-white">Log out</button>
                </form>
            @else
                <div class="flex flex-wrap items-center gap-3 pt-2">
                    <a href="{{ route('sign-up', [], false) }}" data-open-dashboard-modal class="mainframe-pill-primary text-[15px]">Daftar tim &rarr;</a>
                    <a href="{{ route('sign-in', [], false) }}" class="mainframe-pill-glass text-[15px]">Log in</a>
                </div>
            @endauth
        </nav>
    </div>

    {{-- Landing Hero OR Subpage Frosted Header + Content --}}
    @if($isLanding)
        @yield('custom_hero')
        <div id="main-content" class="relative z-[2] w-full">
            @yield('full_bleed_content')
        </div>
    @else
        <div class="relative z-[2] flex flex-1 flex-col pt-24 sm:pt-28">
            {{-- Subpage Header --}}
            <section class="mx-auto w-full max-w-6xl px-5 pb-6 sm:px-8 sm:pb-8 lg:px-12">
                <div class="liquid-glass-text">
                    @hasSection('banner_kicker')
                        <p class="mb-2 text-[13px] font-medium tracking-wide break-words text-white/80 sm:text-[14px]">
                            @yield('banner_kicker')
                        </p>
                    @endif
                    <h1 data-split-heading class="font-heading max-w-4xl text-[clamp(28px,4.5vw,52px)] leading-[1.08] font-medium tracking-tight text-white">
                        @yield('banner_title', 'Competition registration')
                    </h1>
                    @hasSection('banner_subtitle')
                        <p class="mt-3 max-w-2xl text-[14px] leading-[1.6] text-white/85 sm:text-[16px]">
                            @yield('banner_subtitle')
                        </p>
                    @endif
                </div>
            </section>

            {{-- Subpage Liquid Glass Sheet --}}
            <main id="main-content" class="liquid-glass-sheet flex-1 rounded-t-[30px] sm:rounded-t-[40px]">
                <div class="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
                    @yield('content')
                </div>

                @include('partials.mainframe-footer')
            </main>
        </div>
    @endif

    <script src="/js/ogip-webgl.js" defer></script>
    <script src="https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
    <script>
        (function () {
            // 1. Mobile Hamburger Menu & Scroll Progress Navbar
            const navbar = document.getElementById('ogip-navbar');
            const progressBar = document.getElementById('ogip-scroll-progress');
            const alwaysGlass = navbar?.getAttribute('data-always-glass') === 'true';
            const menuBtn = document.getElementById('ogip-mobile-menu-btn');
            const drawer = document.getElementById('ogip-mobile-drawer');
            const bar1 = document.getElementById('ogip-bar-1');
            const bar2 = document.getElementById('ogip-bar-2');
            const bar3 = document.getElementById('ogip-bar-3');
            let menuOpen = false;

            const setMenuState = (open) => {
                menuOpen = open;
                if (!drawer || !menuBtn) return;
                menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
                menuBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
                drawer.setAttribute('aria-hidden', open ? 'false' : 'true');

                drawer.classList.toggle('opacity-100', open);
                drawer.classList.toggle('pointer-events-auto', open);
                drawer.classList.toggle('opacity-0', !open);
                drawer.classList.toggle('pointer-events-none', !open);

                bar1?.classList.toggle('rotate-45', open);
                bar1?.classList.toggle('translate-y-[7px]', open);
                bar2?.classList.toggle('opacity-0', open);
                bar3?.classList.toggle('-rotate-45', open);
                bar3?.classList.toggle('-translate-y-[7px]', open);
                updateNavScroll();
            };

            if (menuBtn) {
                menuBtn.addEventListener('click', () => setMenuState(!menuOpen));
            }
            window.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && menuOpen) setMenuState(false);
            });

            const updateNavScroll = () => {
                const y = window.scrollY || 0;
                const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
                const pct = Math.max(0, Math.min(1, y / maxScroll));
                if (progressBar) {
                    progressBar.style.transform = `scaleX(${pct})`;
                }
                if (navbar && !alwaysGlass) {
                    const scrolled = y > window.innerHeight * 0.35 && !menuOpen;
                    navbar.classList.toggle('liquid-glass-nav', scrolled);
                    navbar.classList.toggle('bg-transparent', !scrolled);
                    navbar.classList.toggle('border-transparent', !scrolled);
                }
            };
            updateNavScroll();
            window.addEventListener('scroll', updateNavScroll, { passive: true });
            window.addEventListener('resize', updateNavScroll, { passive: true });

            // 2. Universal Clipboard Helper (works on Android & iPhone even over HTTP Wi-Fi)
            window.ogipCopyText = async function (text, buttonEl, copiedLabel) {
                let copied = false;
                try {
                    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                        await navigator.clipboard.writeText(text);
                        copied = true;
                    }
                } catch (_) {
                    copied = false;
                }
                if (!copied) {
                    try {
                        const ta = document.createElement('textarea');
                        ta.value = text;
                        ta.setAttribute('readonly', '');
                        ta.style.position = 'fixed';
                        ta.style.top = '-9999px';
                        ta.style.opacity = '0';
                        document.body.appendChild(ta);
                        ta.focus();
                        ta.select();
                        ta.setSelectionRange(0, text.length);
                        copied = document.execCommand('copy');
                        document.body.removeChild(ta);
                    } catch (_) {}
                }
                if (buttonEl && copied) {
                    const prev = buttonEl.getAttribute('data-orig-label') || buttonEl.textContent;
                    buttonEl.setAttribute('data-orig-label', prev);
                    buttonEl.textContent = copiedLabel || 'Tersalin ✓';
                    setTimeout(() => { buttonEl.textContent = prev; }, 2200);
                }
            };

            // 3. Lenis Smooth Scroll + GSAP ScrollTrigger + PopUpReveal
            let lenis = null;
            try {
                const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                const coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

                if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
                    gsap.registerPlugin(ScrollTrigger);
                }

                if (!reduced && !coarsePointer && typeof Lenis !== 'undefined' && typeof gsap !== 'undefined') {
                    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
                    if (typeof ScrollTrigger !== 'undefined') {
                        lenis.on('scroll', ScrollTrigger.update);
                    }
                    gsap.ticker.add((time) => lenis.raf(time * 1000));
                    gsap.ticker.lagSmoothing(0);
                    window.__ogipLenis = lenis;
                }

                if (!reduced && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
                    document.querySelectorAll('[data-split-heading]').forEach((heading) => {
                        const text = heading.textContent.trim();
                        if (!text) return;
                        heading.setAttribute('aria-label', text);
                        const words = text.split(/\s+/);
                        heading.innerHTML = words.map((w, idx) =>
                            `<span aria-hidden="true" class="inline-block overflow-hidden align-bottom pb-[0.04em]"><span data-word class="inline-block">${w}</span>${idx < words.length - 1 ? '&nbsp;' : ''}</span>`
                        ).join('');
                        gsap.fromTo(
                            heading.querySelectorAll('[data-word]'),
                            { yPercent: 110, opacity: 0 },
                            {
                                yPercent: 0,
                                opacity: 1,
                                duration: 0.62,
                                stagger: 0.045,
                                ease: 'power3.out',
                                clearProps: 'transform',
                                scrollTrigger: { trigger: heading, start: 'top 90%', once: true }
                            }
                        );
                    });
                }

                // Bidirectional PopUpReveal matching mainframe.zip PopUpReveal.tsx
                const revealEls = document.querySelectorAll('[data-pop-up], [data-motion-card]');
                if (reduced || typeof IntersectionObserver === 'undefined') {
                    revealEls.forEach((el) => {
                        el.classList.remove('opacity-0', 'translate-y-8', 'scale-[0.97]');
                    });
                } else if (revealEls.length > 0) {
                    revealEls.forEach((el) => {
                        el.classList.add('popup-reveal', 'opacity-0', 'translate-y-8', 'scale-[0.97]');
                    });
                    const io = new IntersectionObserver((entries) => {
                        entries.forEach((entry) => {
                            const el = entry.target;
                            const delay = parseInt(el.getAttribute('data-delay-ms') || '0', 10);
                            if (entry.isIntersecting) {
                                setTimeout(() => {
                                    el.classList.remove('opacity-0', 'translate-y-8', 'scale-[0.97]');
                                    el.classList.add('opacity-100', 'translate-y-0', 'scale-100');
                                }, delay);
                            } else if (entry.boundingClientRect.top > window.innerHeight * 0.94) {
                                el.classList.add('opacity-0', 'translate-y-8', 'scale-[0.97]');
                                el.classList.remove('opacity-100', 'translate-y-0', 'scale-100');
                            }
                        });
                    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
                    revealEls.forEach((el) => io.observe(el));
                }
            } catch (_) {}

            // Smooth in-page anchor links
            document.querySelectorAll('a[data-scroll-target]').forEach((link) => {
                link.addEventListener('click', (e) => {
                    const id = link.getAttribute('data-scroll-target');
                    const target = id ? document.getElementById(id) : null;
                    setMenuState(false);
                    if (!target) return;
                    e.preventDefault();
                    if (lenis) {
                        lenis.scrollTo(target, { offset: -72 });
                    } else {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                    try { history.replaceState(null, '', '#' + id); } catch (_) {}
                });
            });

            // 4. Cross-browser Image Auto-Resizer (Android Chrome + iPhone iOS Safari safe)
            function loadImageSource(file) {
                if (typeof createImageBitmap === 'function') {
                    return createImageBitmap(file).then((bmp) => ({
                        source: bmp,
                        width: bmp.width,
                        height: bmp.height,
                        cleanup: () => { try { bmp.close(); } catch (_) {} }
                    }));
                }
                return new Promise((resolve, reject) => {
                    const url = URL.createObjectURL(file);
                    const img = new Image();
                    img.onload = () => resolve({
                        source: img,
                        width: img.naturalWidth || img.width,
                        height: img.naturalHeight || img.height,
                        cleanup: () => URL.revokeObjectURL(url)
                    });
                    img.onerror = (err) => { URL.revokeObjectURL(url); reject(err); };
                    img.src = url;
                });
            }

            window.ogipPrepareUploadFile = async function (file) {
                if (!file || file.type === 'application/pdf') return { file, wasResized: false };
                const mime = (file.type || '').toLowerCase();
                if (mime && !['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(mime)) {
                    return { file, wasResized: false };
                }
                if (file.size <= 850 * 1024) return { file, wasResized: false };

                let loaded = null;
                try {
                    loaded = await loadImageSource(file);
                    const maxDim = Math.max(loaded.width, loaded.height);
                    if (!maxDim) { loaded.cleanup(); return { file, wasResized: false }; }
                    const scale = Math.min(1, 1600 / maxDim);
                    const w = Math.max(1, Math.round(loaded.width * scale));
                    const h = Math.max(1, Math.round(loaded.height * scale));
                    if (scale === 1 && file.size <= 4.2 * 1024 * 1024) {
                        loaded.cleanup();
                        return { file, wasResized: false };
                    }
                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    if (!ctx) { loaded.cleanup(); return { file, wasResized: false }; }
                    ctx.fillStyle = '#FFFFFF';
                    ctx.fillRect(0, 0, w, h);
                    ctx.drawImage(loaded.source, 0, 0, w, h);
                    loaded.cleanup();
                    loaded = null;

                    const outType = 'image/jpeg';
                    const blob = await new Promise((r) => canvas.toBlob(r, outType, 0.84));
                    if (!blob || blob.size >= file.size) return { file, wasResized: false };
                    const base = (file.name || 'photo').replace(/\.[^.]+$/, '') || 'photo';
                    return { file: new File([blob], base + '.jpg', { type: outType }), wasResized: true };
                } catch (_) {
                    if (loaded) loaded.cleanup();
                    return { file, wasResized: false };
                }
            };
        })();
    </script>
    @stack('scripts')
</body>
</html>
