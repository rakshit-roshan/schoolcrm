/**
 * City Montessori School, Patna City
 * Design Pitch Switcher Sidebar & Admission Widget
 */
(function () {
    // Switcher configuration
    const designs = [
        { id: 1, name: 'Classic Elite', file: 'index.html' },
        { id: 2, name: 'Heritage Gold', file: 'design2.html' },
        { id: 3, name: 'Midnight Cinematic', file: 'design3.html' },
        { id: 4, name: 'Modern Tech', file: 'design4.html' }
    ];

    // Detect current design
    const currentUrl = window.location.pathname;
    const currentFile = currentUrl.substring(currentUrl.lastIndexOf('/') + 1) || 'index.html';
    const activeDesign = designs.find(d => currentFile.includes(d.file)) || designs[0];

    // Injected styles
    const styles = `
        /* ─── LEFT SWITCHER SIDEBAR (GLASSY WHITE) ─── */
        #cms-left-switcher {
            position: fixed;
            left: 16px;
            top: 50%;
            transform: translateY(-50%);
            width: 56px;
            height: auto;
            background: rgba(255, 255, 255, 0.22);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1.5px solid rgba(255, 255, 255, 0.45);
            border-radius: 24px;
            z-index: 999999;
            box-shadow: 0 8px 32px rgba(31, 38, 135, 0.15);
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            padding: 16px 8px;
            overflow: hidden;
            box-sizing: border-box;
            transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1), padding 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        #cms-left-switcher:hover {
            width: 230px;
            padding: 16px 14px;
            background: rgba(255, 255, 255, 0.32);
        }

        .cms-sidebar-header {
            display: flex;
            align-items: center;
            width: 100%;
            margin-bottom: 24px;
            padding: 0 4px;
            gap: 12px;
            flex-shrink: 0;
        }

        .cms-sidebar-logo {
            width: 32px;
            height: 32px;
            background: linear-gradient(135deg, #1e293b, #475569);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #ffffff;
            font-weight: 800;
            font-size: 16px;
            flex-shrink: 0;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        .cms-sidebar-header-text {
            display: flex;
            flex-direction: column;
            opacity: 0;
            max-width: 0;
            overflow: hidden;
            transition: opacity 0.3s ease, max-width 0.3s ease;
            white-space: nowrap;
        }

        #cms-left-switcher:hover .cms-sidebar-header-text {
            opacity: 1;
            max-width: 160px;
        }

        .cms-sidebar-title {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 14px;
            font-weight: 800;
            letter-spacing: 0.5px;
            color: #0f172a;
            margin: 0;
            line-height: 1.2;
        }

        .cms-sidebar-subtitle {
            font-size: 9.5px;
            color: #475569;
            font-weight: 600;
            letter-spacing: 0.5px;
        }

        .cms-sidebar-links {
            display: flex;
            flex-direction: column;
            gap: 10px;
            width: 100%;
            flex-grow: 1;
        }

        .cms-sidebar-btn {
            display: flex;
            align-items: center;
            width: 100%;
            padding: 8px;
            border-radius: 12px;
            text-decoration: none;
            color: #334155;
            transition: all 0.3s ease;
            box-sizing: border-box;
            background: transparent;
            border: 1px solid transparent;
            height: 40px;
        }

        .cms-sidebar-btn:hover {
            color: #0f172a;
            background: rgba(255, 255, 255, 0.45);
            border-color: rgba(255, 255, 255, 0.2);
        }

        .cms-sidebar-btn.active {
            color: #0f172a;
            background: rgba(255, 255, 255, 0.6);
            border-color: rgba(255, 255, 255, 0.55);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .cms-num-circle {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 1.5px solid rgba(15, 23, 42, 0.35);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11px;
            font-weight: 800;
            flex-shrink: 0;
            transition: all 0.3s ease;
            color: #0f172a;
        }

        .cms-sidebar-btn.active .cms-num-circle {
            border-color: #0f172a;
            background: #0f172a;
            color: #ffffff;
        }

        .cms-active-dot {
            width: 8px;
            height: 8px;
            background: #ffffff;
            border-radius: 50%;
            display: inline-block;
        }

        .cms-layout-name {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 13px;
            font-weight: 700;
            opacity: 0;
            max-width: 0;
            overflow: hidden;
            transition: opacity 0.3s ease, max-width 0.3s ease, margin-left 0.3s ease;
            white-space: nowrap;
            margin-left: 0;
        }

        #cms-left-switcher:hover .cms-layout-name {
            opacity: 1;
            max-width: 150px;
            margin-left: 12px;
        }

        .cms-sidebar-footer {
            width: 100%;
            margin-top: 24px;
            text-align: center;
            flex-shrink: 0;
        }

        .cms-sidebar-tag {
            background: rgba(15, 23, 42, 0.08);
            color: #0f172a;
            font-size: 9px;
            font-weight: 800;
            padding: 3px 8px;
            border-radius: 100px;
            border: 1px solid rgba(15, 23, 42, 0.15);
            text-transform: uppercase;
            letter-spacing: 0.5px;
            opacity: 0;
            transition: opacity 0.3s ease;
            display: inline-block;
            white-space: nowrap;
        }

        #cms-left-switcher:hover .cms-sidebar-tag {
            opacity: 1;
        }

        /* ─── RIGHT ADMISSION WIDGET (BASE STYLE) ─── */
        #cms-admission-tab {
            position: fixed;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            z-index: 999998;
            color: #fff;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-weight: 800;
            font-size: 11px;
            letter-spacing: 1.5px;
            cursor: pointer;
            border-radius: 16px 0 0 16px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-right: none;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px 10px;
            gap: 10px;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        #cms-admission-tab:hover {
            padding-right: 14px;
        }

        .cms-tab-icon {
            font-size: 15px;
        }

        .cms-tab-text {
            writing-mode: vertical-rl;
            text-orientation: mixed;
            transform: rotate(180deg);
        }

        #cms-admission-panel {
            position: fixed;
            right: -400px;
            top: 0;
            bottom: 0;
            width: 380px;
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            z-index: 999999;
            box-shadow: -10px 0 45px rgba(0, 0, 0, 0.35);
            transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            display: flex;
            flex-direction: column;
            padding: 32px 28px;
            box-sizing: border-box;
            overflow-y: auto;
        }

        #cms-admission-panel.open {
            right: 0;
        }

        .cms-panel-close-btn {
            position: absolute;
            top: 20px;
            right: 20px;
            background: transparent;
            border: none;
            font-size: 32px;
            font-weight: 300;
            cursor: pointer;
            line-height: 1;
            padding: 4px;
            transition: all 0.2s ease;
        }

        .cms-panel-close-btn:hover {
            transform: rotate(90deg);
        }

        .cms-panel-content {
            display: flex;
            flex-direction: column;
            height: 100%;
        }

        .cms-panel-header {
            text-align: center;
            margin-bottom: 28px;
            margin-top: 10px;
        }

        .cms-panel-logo-wrap {
            width: 54px;
            height: 54px;
            border-radius: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 14px;
        }

        .cms-panel-title {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 20px;
            font-weight: 800;
            margin: 0 0 6px 0;
            letter-spacing: 0.5px;
        }

        .cms-panel-subtitle {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 12px;
            margin: 0;
            font-weight: 700;
            letter-spacing: 0.5px;
        }

        .cms-panel-form {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .cms-panel-form.hidden {
            display: none;
        }

        .cms-form-group {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .cms-form-group label {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .cms-form-group input,
        .cms-form-group select,
        .cms-form-group textarea {
            border-radius: 8px;
            padding: 10px 14px;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 13.5px;
            outline: none;
            box-sizing: border-box;
            transition: all 0.3s ease;
        }

        .cms-form-group input::placeholder,
        .cms-form-group textarea::placeholder {
            color: #94a3b8;
            opacity: 0.7;
        }

        .cms-form-submit-btn {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-weight: 800;
            font-size: 14px;
            padding: 12px;
            border-radius: 8px;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            margin-top: 8px;
            transition: all 0.3s ease;
        }

        .cms-form-submit-btn:hover {
            transform: translateY(-1px);
        }

        .cms-form-submit-btn:active {
            transform: translateY(0);
        }

        .cms-btn-arrow {
            transition: transform 0.3s ease;
        }

        .cms-form-submit-btn:hover .cms-btn-arrow {
            transform: translateX(4px);
        }

        /* Success card state */
        .cms-panel-success {
            display: none;
            flex-direction: column;
            align-items: center;
            text-align: center;
            justify-content: center;
            margin-top: 40px;
            animation: fadeIn 0.4s ease forwards;
        }

        .cms-panel-success.visible {
            display: flex;
        }

        .cms-success-icon-wrap {
            width: 72px;
            height: 72px;
            background: rgba(16, 185, 129, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
            box-shadow: 0 0 20px rgba(16, 185, 129, 0.1);
        }

        .cms-success-title {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 22px;
            font-weight: 800;
            color: #10b981;
            margin: 0 0 10px 0;
        }

        .cms-success-message {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 14px;
            margin: 0 0 8px 0;
            line-height: 1.5;
        }

        .cms-success-note {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 12.5px;
            margin: 0 0 32px 0;
            line-height: 1.5;
        }

        .cms-success-reset-btn {
            background: transparent;
            border-radius: 8px;
            padding: 10px 20px;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-weight: 700;
            font-size: 13px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 420px) {
            #cms-admission-panel {
                width: 100vw;
                right: -100vw;
                padding: 24px 20px;
            }
            #cms-left-switcher {
                left: 8px;
            }
        }

        /* ─── THEME 1: CLASSIC ELITE (Blue & Gold / Orange) ─── */
        #cms-admission-tab.cms-theme-d1 {
            background: linear-gradient(135deg, #002886, #a43e00);
            box-shadow: -4px 0 20px rgba(0, 40, 134, 0.3);
        }
        #cms-admission-panel.cms-theme-d1 {
            background: rgba(255, 255, 255, 0.92);
            border-left: 3px solid #002886;
            color: #1a1b22;
        }
        #cms-admission-panel.cms-theme-d1 .cms-panel-logo-wrap {
            background: rgba(0, 40, 134, 0.08);
        }
        #cms-admission-panel.cms-theme-d1 .cms-panel-title { color: #002886; }
        #cms-admission-panel.cms-theme-d1 .cms-panel-subtitle { color: #a43e00; }
        #cms-admission-panel.cms-theme-d1 .cms-form-group label { color: #5a5e6a; }
        #cms-admission-panel.cms-theme-d1 .cms-form-group input,
        #cms-admission-panel.cms-theme-d1 .cms-form-group select,
        #cms-admission-panel.cms-theme-d1 .cms-form-group textarea {
            background: rgba(0, 0, 0, 0.03);
            border: 1px solid rgba(0, 0, 0, 0.1);
            color: #1a1b22;
        }
        #cms-admission-panel.cms-theme-d1 .cms-form-group input:focus,
        #cms-admission-panel.cms-theme-d1 .cms-form-group select:focus,
        #cms-admission-panel.cms-theme-d1 .cms-form-group textarea:focus {
            background: #ffffff;
            border-color: #002886;
            box-shadow: 0 0 10px rgba(0, 40, 134, 0.15);
        }
        #cms-admission-panel.cms-theme-d1 .cms-form-group select option {
            background: #ffffff;
            color: #1a1b22;
        }
        #cms-admission-panel.cms-theme-d1 .cms-form-submit-btn {
            background: linear-gradient(135deg, #002886, #163ca7);
            color: #ffffff;
            box-shadow: 0 4px 15px rgba(0, 40, 134, 0.2);
        }
        #cms-admission-panel.cms-theme-d1 .cms-form-submit-btn:hover {
            box-shadow: 0 6px 20px rgba(0, 40, 134, 0.35);
        }
        #cms-admission-panel.cms-theme-d1 .cms-panel-close-btn { color: #5a5e6a; }
        #cms-admission-panel.cms-theme-d1 .cms-panel-close-btn:hover { color: #002886; }
        #cms-admission-panel.cms-theme-d1 .cms-success-message { color: #1a1b22; }
        #cms-admission-panel.cms-theme-d1 .cms-success-note { color: #5a5e6a; }
        #cms-admission-panel.cms-theme-d1 .cms-success-note strong { color: #1a1b22; }
        #cms-admission-panel.cms-theme-d1 .cms-success-reset-btn {
            color: #002886;
            border: 1px solid rgba(0, 40, 134, 0.3);
        }
        #cms-admission-panel.cms-theme-d1 .cms-success-reset-btn:hover {
            background: rgba(0, 40, 134, 0.05);
            border-color: #002886;
        }

        /* ─── THEME 2: ROYAL HERITAGE (Deep Navy & Gold) ─── */
        #cms-admission-tab.cms-theme-d2 {
            background: linear-gradient(135deg, #B8892A, #D4A53C);
            box-shadow: -4px 0 20px rgba(184, 137, 42, 0.35);
        }
        #cms-admission-panel.cms-theme-d2 {
            background: rgba(253, 252, 249, 0.94);
            border-left: 3px solid #B8892A;
            color: #0C1B3A;
        }
        #cms-admission-panel.cms-theme-d2 .cms-panel-logo-wrap {
            background: rgba(184, 137, 42, 0.1);
        }
        #cms-admission-panel.cms-theme-d2 .cms-panel-title {
            font-family: 'Cormorant Garamond', serif;
            font-size: 24px;
            color: #0C1B3A;
        }
        #cms-admission-panel.cms-theme-d2 .cms-panel-subtitle { color: #B8892A; }
        #cms-admission-panel.cms-theme-d2 .cms-form-group label { color: #5A6A80; }
        #cms-admission-panel.cms-theme-d2 .cms-form-group input,
        #cms-admission-panel.cms-theme-d2 .cms-form-group select,
        #cms-admission-panel.cms-theme-d2 .cms-form-group textarea {
            background: rgba(12, 27, 58, 0.03);
            border: 1px solid rgba(12, 27, 58, 0.1);
            color: #0C1B3A;
        }
        #cms-admission-panel.cms-theme-d2 .cms-form-group input:focus,
        #cms-admission-panel.cms-theme-d2 .cms-form-group select:focus,
        #cms-admission-panel.cms-theme-d2 .cms-form-group textarea:focus {
            background: #ffffff;
            border-color: #B8892A;
            box-shadow: 0 0 10px rgba(184, 137, 42, 0.15);
        }
        #cms-admission-panel.cms-theme-d2 .cms-form-group select option {
            background: #ffffff;
            color: #0C1B3A;
        }
        #cms-admission-panel.cms-theme-d2 .cms-form-submit-btn {
            background: linear-gradient(135deg, #0C1B3A, #1A2F5A);
            color: #ffffff;
            box-shadow: 0 4px 15px rgba(12, 27, 58, 0.2);
        }
        #cms-admission-panel.cms-theme-d2 .cms-form-submit-btn:hover {
            box-shadow: 0 6px 20px rgba(12, 27, 58, 0.35);
        }
        #cms-admission-panel.cms-theme-d2 .cms-panel-close-btn { color: #5A6A80; }
        #cms-admission-panel.cms-theme-d2 .cms-panel-close-btn:hover { color: #0C1B3A; }
        #cms-admission-panel.cms-theme-d2 .cms-success-title { color: #B8892A; }
        #cms-admission-panel.cms-theme-d2 .cms-success-message { color: #0C1B3A; }
        #cms-admission-panel.cms-theme-d2 .cms-success-note { color: #5A6A80; }
        #cms-admission-panel.cms-theme-d2 .cms-success-note strong { color: #0C1B3A; }
        #cms-admission-panel.cms-theme-d2 .cms-success-reset-btn {
            color: #B8892A;
            border: 1px solid rgba(184, 137, 42, 0.3);
        }
        #cms-admission-panel.cms-theme-d2 .cms-success-reset-btn:hover {
            background: rgba(184, 137, 42, 0.05);
            border-color: #B8892A;
        }

        /* ─── THEME 3: MIDNIGHT CINEMATIC (Deep Dark & Orange/Saffron) ─── */
        #cms-admission-tab.cms-theme-d3 {
            background: linear-gradient(135deg, #d7790d, #ffb77a);
            color: #0c1c3f;
            box-shadow: -4px 0 20px rgba(215, 121, 13, 0.3);
        }
        #cms-admission-panel.cms-theme-d3 {
            background: rgba(18, 20, 20, 0.94);
            border-left: 3px solid #d7790d;
            color: #e2e2e2;
        }
        #cms-admission-panel.cms-theme-d3 .cms-panel-logo-wrap {
            background: rgba(215, 121, 13, 0.1);
        }
        #cms-admission-panel.cms-theme-d3 .cms-panel-title { color: #e9c349; }
        #cms-admission-panel.cms-theme-d3 .cms-panel-subtitle { color: #ffb77a; }
        #cms-admission-panel.cms-theme-d3 .cms-form-group label { color: #c6c6cc; }
        #cms-admission-panel.cms-theme-d3 .cms-form-group input,
        #cms-admission-panel.cms-theme-d3 .cms-form-group select,
        #cms-admission-panel.cms-theme-d3 .cms-form-group textarea {
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            color: #e2e2e2;
        }
        #cms-admission-panel.cms-theme-d3 .cms-form-group input:focus,
        #cms-admission-panel.cms-theme-d3 .cms-form-group select:focus,
        #cms-admission-panel.cms-theme-d3 .cms-form-group textarea:focus {
            background: rgba(255, 255, 255, 0.08);
            border-color: #d7790d;
            box-shadow: 0 0 10px rgba(215, 121, 13, 0.2);
        }
        #cms-admission-panel.cms-theme-d3 .cms-form-group select option {
            background: #0f172a;
            color: #e2e2e2;
        }
        #cms-admission-panel.cms-theme-d3 .cms-form-submit-btn {
            background: linear-gradient(135deg, #d7790d, #fe6a19);
            color: #ffffff;
            box-shadow: 0 4px 15px rgba(215, 121, 13, 0.25);
        }
        #cms-admission-panel.cms-theme-d3 .cms-form-submit-btn:hover {
            box-shadow: 0 6px 20px rgba(215, 121, 13, 0.4);
        }
        #cms-admission-panel.cms-theme-d3 .cms-panel-close-btn { color: #c6c6cc; }
        #cms-admission-panel.cms-theme-d3 .cms-panel-close-btn:hover { color: #ffb77a; }
        #cms-admission-panel.cms-theme-d3 .cms-success-title { color: #d7790d; }
        #cms-admission-panel.cms-theme-d3 .cms-success-message { color: #e2e2e2; }
        #cms-admission-panel.cms-theme-d3 .cms-success-note { color: #c6c6cc; }
        #cms-admission-panel.cms-theme-d3 .cms-success-note strong { color: #e2e2e2; }
        #cms-admission-panel.cms-theme-d3 .cms-success-reset-btn {
            color: #ffb77a;
            border: 1px solid rgba(255, 183, 122, 0.3);
        }
        #cms-admission-panel.cms-theme-d3 .cms-success-reset-btn:hover {
            background: rgba(255, 183, 122, 0.05);
            border-color: #ffb77a;
        }

        /* ─── THEME 4: MODERN TECH (Modern Blue & Orange) ─── */
        #cms-admission-tab.cms-theme-d4 {
            background: linear-gradient(135deg, #3656c0, #fe6a19);
            box-shadow: -4px 0 20px rgba(54, 86, 192, 0.3);
        }
        #cms-admission-panel.cms-theme-d4 {
            background: rgba(250, 248, 255, 0.94);
            border-left: 3px solid #3656c0;
            color: #1a1b22;
        }
        #cms-admission-panel.cms-theme-d4 .cms-panel-logo-wrap {
            background: rgba(54, 86, 192, 0.08);
        }
        #cms-admission-panel.cms-theme-d4 .cms-panel-title { color: #3656c0; }
        #cms-admission-panel.cms-theme-d4 .cms-panel-subtitle { color: #fe6a19; }
        #cms-admission-panel.cms-theme-d4 .cms-form-group label { color: #444653; }
        #cms-admission-panel.cms-theme-d4 .cms-form-group input,
        #cms-admission-panel.cms-theme-d4 .cms-form-group select,
        #cms-admission-panel.cms-theme-d4 .cms-form-group textarea {
            background: rgba(0, 0, 0, 0.03);
            border: 1px solid rgba(0, 0, 0, 0.1);
            color: #1a1b22;
        }
        #cms-admission-panel.cms-theme-d4 .cms-form-group input:focus,
        #cms-admission-panel.cms-theme-d4 .cms-form-group select:focus,
        #cms-admission-panel.cms-theme-d4 .cms-form-group textarea:focus {
            background: #ffffff;
            border-color: #3656c0;
            box-shadow: 0 0 10px rgba(54, 86, 192, 0.15);
        }
        #cms-admission-panel.cms-theme-d4 .cms-form-group select option {
            background: #ffffff;
            color: #1a1b22;
        }
        #cms-admission-panel.cms-theme-d4 .cms-form-submit-btn {
            background: linear-gradient(135deg, #3656c0, #1a3faa);
            color: #ffffff;
            box-shadow: 0 4px 15px rgba(54, 86, 192, 0.2);
        }
        #cms-admission-panel.cms-theme-d4 .cms-form-submit-btn:hover {
            box-shadow: 0 6px 20px rgba(54, 86, 192, 0.35);
        }
        #cms-admission-panel.cms-theme-d4 .cms-panel-close-btn { color: #444653; }
        #cms-admission-panel.cms-theme-d4 .cms-panel-close-btn:hover { color: #3656c0; }
        #cms-admission-panel.cms-theme-d4 .cms-success-title { color: #3656c0; }
        #cms-admission-panel.cms-theme-d4 .cms-success-message { color: #1a1b22; }
        #cms-admission-panel.cms-theme-d4 .cms-success-note { color: #444653; }
        #cms-admission-panel.cms-theme-d4 .cms-success-note strong { color: #1a1b22; }
        #cms-admission-panel.cms-theme-d4 .cms-success-reset-btn {
            color: #3656c0;
            border: 1px solid rgba(54, 86, 192, 0.3);
        }
        #cms-admission-panel.cms-theme-d4 .cms-success-reset-btn:hover {
            background: rgba(54, 86, 192, 0.05);
            border-color: #3656c0;
        }
    `;

    // Initialize switcher elements
    function init() {
        // Inject CSS Styles
        const styleSheet = document.createElement("style");
        styleSheet.innerText = styles;
        document.head.appendChild(styleSheet);

        // 1. Create Left Switcher Sidebar
        const leftSwitcher = document.createElement('div');
        leftSwitcher.id = 'cms-left-switcher';
        
        let linksHtml = '';
        designs.forEach(d => {
            const isActive = d.id === activeDesign.id;
            linksHtml += `
                <a href="${d.file}" class="cms-sidebar-btn ${isActive ? 'active' : ''}">
                    <span class="cms-num-circle">${isActive ? '<span class="cms-active-dot"></span>' : d.id}</span>
                    <span class="cms-layout-name">${d.name}</span>
                </a>
            `;
        });
        
        leftSwitcher.innerHTML = `
            <div class="cms-sidebar-header">
                <div class="cms-sidebar-logo">C</div>
                <div class="cms-sidebar-header-text">
                    <h5 class="cms-sidebar-title">Design Pitch</h5>
                    <span class="cms-sidebar-subtitle">Patna City CMS</span>
                </div>
            </div>
            <div class="cms-sidebar-links">
                ${linksHtml}
            </div>
            <div class="cms-sidebar-footer">
                <span class="cms-sidebar-tag">Live Pitch</span>
            </div>
        `;

        // 2. Create Right Admission Enquiry Widget
        const admissionTab = document.createElement('div');
        admissionTab.id = 'cms-admission-tab';
        admissionTab.classList.add('cms-theme-d' + activeDesign.id);
        admissionTab.innerHTML = `
            <span class="cms-tab-icon">📋</span>
            <span class="cms-tab-text">ADMISSION ENQUIRY 2025-26</span>
        `;

        // 3. Create Right Admission Panel
        const admissionPanel = document.createElement('div');
        admissionPanel.id = 'cms-admission-panel';
        admissionPanel.classList.add('cms-theme-d' + activeDesign.id);
        admissionPanel.innerHTML = `
            <button class="cms-panel-close-btn" id="cms-panel-close-btn">&times;</button>
            <div class="cms-panel-content">
                <div class="cms-panel-header">
                    <div class="cms-panel-logo-wrap">
                        <span class="material-symbols-outlined" style="font-size: 32px; font-variation-settings: 'FILL' 1;">school</span>
                    </div>
                    <h3 class="cms-panel-title">Admission Enquiry</h3>
                    <p class="cms-panel-subtitle">City Montessori School, Patna City</p>
                </div>
                
                <form id="cms-panel-form" class="cms-panel-form">
                    <div class="cms-form-group">
                        <label for="cms-student-name">Student Name *</label>
                        <input type="text" id="cms-student-name" required placeholder="Enter student's full name" autocomplete="off" />
                    </div>
                    <div class="cms-form-group">
                        <label for="cms-parent-name">Parent / Guardian Name *</label>
                        <input type="text" id="cms-parent-name" required placeholder="Enter parent's full name" autocomplete="off" />
                    </div>
                    <div class="cms-form-group">
                        <label for="cms-contact-phone">Contact Mobile *</label>
                        <input type="tel" id="cms-contact-phone" required placeholder="Enter 10-digit mobile number" pattern="[0-9]{10}" title="Please enter a valid 10-digit phone number" autocomplete="off" />
                    </div>
                    <div class="cms-form-group">
                        <label for="cms-grade-level">Grade Level / Class *</label>
                        <select id="cms-grade-level" required>
                            <option value="" disabled selected>Select class seeking admission</option>
                            <option value="Nursery">Nursery / Playgroup</option>
                            <option value="LKG">L.K.G.</option>
                            <option value="UKG">U.K.G.</option>
                            <option value="Class I">Class I</option>
                            <option value="Class II">Class II</option>
                            <option value="Class III">Class III</option>
                            <option value="Class IV">Class IV</option>
                            <option value="Class V">Class V</option>
                            <option value="Class VI">Class VI</option>
                            <option value="Class VII">Class VII</option>
                            <option value="Class VIII">Class VIII</option>
                            <option value="Class IX">Class IX</option>
                            <option value="Class XI">Class XI (Science/Commerce)</option>
                        </select>
                    </div>
                    <div class="cms-form-group">
                        <label for="cms-enquiry-message">Queries / Message</label>
                        <textarea id="cms-enquiry-message" rows="3" placeholder="Enter any specific queries or messages"></textarea>
                    </div>
                    
                    <button type="submit" class="cms-form-submit-btn">
                        Submit Enquiry <span class="cms-btn-arrow">&rarr;</span>
                    </button>
                </form>
                
                <div id="cms-panel-success" class="cms-panel-success">
                    <div class="cms-success-icon-wrap">
                        <span class="material-symbols-outlined" style="font-size: 40px; color: #10b981; font-variation-settings: 'FILL' 1;">check_circle</span>
                    </div>
                    <h4 class="cms-success-title">Enquiry Submitted!</h4>
                    <p class="cms-success-message">Thank you for contacting City Montessori School, Patna City.</p>
                    <p class="cms-success-note">Our admissions desk will contact you at <strong id="cms-success-phone-val"></strong> within 24 hours.</p>
                    <button type="button" class="cms-success-reset-btn" id="cms-success-reset-btn">Submit Another Enquiry</button>
                </div>
            </div>
        `;

        document.body.appendChild(leftSwitcher);
        document.body.appendChild(admissionTab);
        document.body.appendChild(admissionPanel);

        // ─── EVENT LISTENERS ───────────────────
        
        // Open Slide-out
        admissionTab.addEventListener('click', (e) => {
            e.stopPropagation();
            admissionPanel.classList.add('open');
        });

        // Close Slide-out
        document.getElementById('cms-panel-close-btn').addEventListener('click', () => {
            admissionPanel.classList.remove('open');
        });

        // Submit Form
        const form = document.getElementById('cms-panel-form');
        const successCard = document.getElementById('cms-panel-success');
        const successPhoneVal = document.getElementById('cms-success-phone-val');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const phone = document.getElementById('cms-contact-phone').value;
            
            // Format phone number
            successPhoneVal.textContent = "+91 " + phone;
            
            // Toggle view states
            form.classList.add('hidden');
            successCard.classList.add('visible');
        });

        // Reset Form / Submit Another
        document.getElementById('cms-success-reset-btn').addEventListener('click', () => {
            form.reset();
            form.classList.remove('hidden');
            successCard.classList.remove('visible');
        });

        // Close panel when clicking outside of it
        document.addEventListener('click', (e) => {
            if (!admissionPanel.contains(e.target) && 
                !admissionTab.contains(e.target) && 
                admissionPanel.classList.contains('open')) {
                admissionPanel.classList.remove('open');
            }
        });

        // ─── STATISTICS COUNT-UP ANIMATION ─────
        function animateCounters() {
            const observerOptions = {
                threshold: 0.1
            };

            const counterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        observer.unobserve(el);

                        const text = el.textContent.trim();
                        const numMatch = text.match(/[0-9,.]+/);
                        if (!numMatch) return;

                        const numStr = numMatch[0];
                        const rawNum = parseFloat(numStr.replace(/,/g, ''));
                        if (isNaN(rawNum)) return;

                        const prefix = text.substring(0, text.indexOf(numStr));
                        const suffix = text.substring(text.indexOf(numStr) + numStr.length);

                        const hasCommas = numStr.includes(',');
                        const decimalMatch = numStr.match(/\.(\d+)/);
                        const decimalPlaces = decimalMatch ? decimalMatch[1].length : 0;

                        const duration = 1500; // 1.5 seconds
                        let startTime = null;

                        function updateCount(timestamp) {
                            if (!startTime) startTime = timestamp;
                            const progress = Math.min((timestamp - startTime) / duration, 1);
                            const easeProgress = progress * (2 - progress); // easeOutQuad
                            const currentVal = easeProgress * rawNum;

                            let formattedVal = currentVal.toFixed(decimalPlaces);
                            if (hasCommas) {
                                const parts = formattedVal.split('.');
                                parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                                formattedVal = parts.join('.');
                            }

                            el.textContent = prefix + formattedVal + suffix;

                            if (progress < 1) {
                                requestAnimationFrame(updateCount);
                            } else {
                                el.textContent = text;
                            }
                        }

                        requestAnimationFrame(updateCount);
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.stat-counter').forEach(el => {
                counterObserver.observe(el);
            });
        }

        // Run the counter animation
        animateCounters();
    }

    // Run on DOM Content Loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
