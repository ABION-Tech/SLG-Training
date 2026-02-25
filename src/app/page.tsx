'use client'

export default function Home() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ServeLead Global - Professional Training & Development</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        /* ============================================
           CSS RESET & BASE STYLES
           ============================================ */
        *, *::before, *::after {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            /* Brand Colors */
            --primary: #1c8b2b;
            --primary-dark: #157324;
            --primary-light: #28a745;
            --secondary: #070707;
            --accent: #192a3d;
            --accent-light: #2d4a6b;
            --white: #ffffff;
            --gray-50: #f8fafc;
            --gray-100: #f1f5f9;
            --gray-200: #e2e8f0;
            --gray-300: #cbd5e1;
            --gray-400: #94a3b8;
            --gray-500: #64748b;
            --gray-600: #475569;
            --gray-700: #334155;
            --gray-800: #1e293b;
            --gray-900: #0f172a;
            
            /* Gradients */
            --gradient-primary: linear-gradient(135deg, #1c8b2b 0%, #28a745 100%);
            --gradient-dark: linear-gradient(135deg, #192a3d 0%, #0f172a 100%);
            --gradient-hero: linear-gradient(135deg, #192a3d 0%, #1c8b2b 50%, #28a745 100%);
            
            /* Shadows */
            --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
            --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            --shadow-md: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            --shadow-lg: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            --shadow-xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            --shadow-card: 0 10px 40px rgba(28, 139, 43, 0.15);
            --shadow-card-hover: 0 20px 60px rgba(28, 139, 43, 0.25);
            
            /* Transitions */
            --transition-fast: 0.15s ease;
            --transition: 0.3s ease;
            --transition-slow: 0.5s ease;
            --transition-bounce: 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            
            /* Border Radius */
            --radius-sm: 0.375rem;
            --radius: 0.5rem;
            --radius-md: 0.75rem;
            --radius-lg: 1rem;
            --radius-xl: 1.5rem;
            --radius-2xl: 2rem;
            --radius-full: 9999px;
        }

        html {
            scroll-behavior: smooth;
            font-size: 16px;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: var(--gray-700);
            background-color: var(--white);
            overflow-x: hidden;
        }

        h1, h2, h3, h4, h5, h6 {
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            line-height: 1.2;
            color: var(--secondary);
        }

        a {
            text-decoration: none;
            color: inherit;
            transition: var(--transition);
        }

        img {
            max-width: 100%;
            height: auto;
            display: block;
        }

        /* ============================================
           UTILITY CLASSES
           ============================================ */
        .container {
            width: 100%;
            max-width: 1280px;
            margin: 0 auto;
            padding: 0 1.5rem;
        }

        .section {
            padding: 5rem 0;
        }

        .section-lg {
            padding: 7rem 0;
        }

        .text-center { text-align: center; }
        .text-primary { color: var(--primary); }
        .text-white { color: var(--white); }
        .text-accent { color: var(--accent); }

        .bg-primary { background-color: var(--primary); }
        .bg-accent { background-color: var(--accent); }
        .bg-gray { background-color: var(--gray-50); }

        /* ============================================
           ANIMATIONS
           ============================================ */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeInDown {
            from {
                opacity: 0;
                transform: translateY(-30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes scaleIn {
            from {
                opacity: 0;
                transform: scale(0.9);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes float {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-10px);
            }
        }

        @keyframes pulse {
            0%, 100% {
                opacity: 1;
            }
            50% {
                opacity: 0.7;
            }
        }

        @keyframes shimmer {
            0% {
                background-position: -200% 0;
            }
            100% {
                background-position: 200% 0;
            }
        }

        @keyframes rotate {
            from {
                transform: rotate(0deg);
            }
            to {
                transform: rotate(360deg);
            }
        }

        .animate-fade-up {
            animation: fadeInUp 0.8s ease forwards;
        }

        .animate-fade-down {
            animation: fadeInDown 0.8s ease forwards;
        }

        .animate-fade-left {
            animation: fadeInLeft 0.8s ease forwards;
        }

        .animate-fade-right {
            animation: fadeInRight 0.8s ease forwards;
        }

        .animate-scale {
            animation: scaleIn 0.6s ease forwards;
        }

        .animate-float {
            animation: float 3s ease-in-out infinite;
        }

        .animate-delay-1 { animation-delay: 0.1s; }
        .animate-delay-2 { animation-delay: 0.2s; }
        .animate-delay-3 { animation-delay: 0.3s; }
        .animate-delay-4 { animation-delay: 0.4s; }
        .animate-delay-5 { animation-delay: 0.5s; }
        .animate-delay-6 { animation-delay: 0.6s; }

        /* ============================================
           HEADER & NAVIGATION
           ============================================ */
        .header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            box-shadow: var(--shadow);
            transition: var(--transition);
        }

        .header.scrolled {
            background: rgba(255, 255, 255, 0.98);
            box-shadow: var(--shadow-md);
        }

        .nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 0;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .logo-icon {
            width: 48px;
            height: 48px;
            background: var(--gradient-primary);
            border-radius: var(--radius-lg);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--white);
            font-weight: 800;
            font-size: 1.25rem;
            font-family: 'Poppins', sans-serif;
            box-shadow: var(--shadow-md);
            transition: var(--transition);
        }

        .logo:hover .logo-icon {
            transform: scale(1.05);
            box-shadow: var(--shadow-lg);
        }

        .logo-text {
            font-family: 'Poppins', sans-serif;
            font-weight: 800;
            font-size: 1.5rem;
            color: var(--secondary);
        }

        .logo-text span {
            color: var(--primary);
        }

        .nav-links {
            display: flex;
            align-items: center;
            gap: 2.5rem;
            list-style: none;
        }

        .nav-links a {
            font-weight: 500;
            color: var(--gray-600);
            position: relative;
            padding: 0.5rem 0;
        }

        .nav-links a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--gradient-primary);
            transition: var(--transition);
        }

        .nav-links a:hover {
            color: var(--primary);
        }

        .nav-links a:hover::after {
            width: 100%;
        }

        .nav-cta {
            display: flex;
            gap: 1rem;
        }

        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 0.875rem 1.75rem;
            font-family: 'Poppins', sans-serif;
            font-weight: 600;
            font-size: 0.95rem;
            border-radius: var(--radius-full);
            border: none;
            cursor: pointer;
            transition: var(--transition);
            position: relative;
            overflow: hidden;
        }

        .btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: var(--transition-slow);
        }

        .btn:hover::before {
            left: 100%;
        }

        .btn-primary {
            background: var(--gradient-primary);
            color: var(--white);
            box-shadow: var(--shadow-md);
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow-lg);
        }

        .btn-outline {
            background: transparent;
            color: var(--primary);
            border: 2px solid var(--primary);
        }

        .btn-outline:hover {
            background: var(--primary);
            color: var(--white);
            transform: translateY(-2px);
        }

        .btn-white {
            background: var(--white);
            color: var(--primary);
            box-shadow: var(--shadow-md);
        }

        .btn-white:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow-lg);
        }

        .btn-lg {
            padding: 1rem 2.25rem;
            font-size: 1.05rem;
        }

        .mobile-menu-btn {
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--secondary);
            cursor: pointer;
        }

        /* ============================================
           HERO SECTION
           ============================================ */
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            position: relative;
            background: var(--gradient-dark);
            overflow: hidden;
            padding-top: 80px;
        }

        .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
            opacity: 0.5;
        }

        .hero-bg-shapes {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            overflow: hidden;
            pointer-events: none;
        }

        .hero-shape {
            position: absolute;
            border-radius: 50%;
            opacity: 0.1;
        }

        .hero-shape-1 {
            width: 600px;
            height: 600px;
            background: var(--primary);
            top: -200px;
            right: -200px;
            animation: float 8s ease-in-out infinite;
        }

        .hero-shape-2 {
            width: 400px;
            height: 400px;
            background: var(--primary-light);
            bottom: -100px;
            left: -100px;
            animation: float 6s ease-in-out infinite reverse;
        }

        .hero-shape-3 {
            width: 200px;
            height: 200px;
            background: var(--primary);
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: pulse 4s ease-in-out infinite;
        }

        .hero-content {
            position: relative;
            z-index: 1;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .hero-text {
            color: var(--white);
        }

        .hero-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(28, 139, 43, 0.2);
            border: 1px solid rgba(28, 139, 43, 0.3);
            padding: 0.5rem 1rem;
            border-radius: var(--radius-full);
            font-size: 0.875rem;
            font-weight: 500;
            color: var(--primary-light);
            margin-bottom: 1.5rem;
            animation: fadeInDown 0.8s ease forwards;
        }

        .hero-badge i {
            color: var(--primary-light);
        }

        .hero-title {
            font-size: clamp(2.5rem, 5vw, 4rem);
            color: var(--white);
            margin-bottom: 1.5rem;
            line-height: 1.1;
            animation: fadeInUp 0.8s ease forwards;
        }

        .hero-title .highlight {
            background: var(--gradient-primary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .hero-description {
            font-size: 1.25rem;
            color: var(--gray-300);
            margin-bottom: 2rem;
            max-width: 540px;
            animation: fadeInUp 0.8s ease forwards;
            animation-delay: 0.2s;
            opacity: 0;
        }

        .hero-buttons {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
            animation: fadeInUp 0.8s ease forwards;
            animation-delay: 0.4s;
            opacity: 0;
        }

        .hero-stats {
            display: flex;
            gap: 3rem;
            margin-top: 3rem;
            padding-top: 2rem;
            border-top: 1px solid rgba(255,255,255,0.1);
            animation: fadeInUp 0.8s ease forwards;
            animation-delay: 0.6s;
            opacity: 0;
        }

        .hero-stat {
            text-align: center;
        }

        .hero-stat-number {
            font-family: 'Poppins', sans-serif;
            font-size: 2.5rem;
            font-weight: 800;
            color: var(--primary-light);
        }

        .hero-stat-label {
            font-size: 0.875rem;
            color: var(--gray-400);
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .hero-visual {
            position: relative;
            animation: fadeInRight 1s ease forwards;
            animation-delay: 0.3s;
            opacity: 0;
        }

        .hero-image-container {
            position: relative;
            padding: 2rem;
        }

        .hero-image-bg {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--gradient-primary);
            border-radius: var(--radius-2xl);
            transform: rotate(-5deg);
            opacity: 0.3;
        }

        .hero-card {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border-radius: var(--radius-xl);
            padding: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            position: relative;
        }

        .hero-card-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }

        .hero-card-icon {
            width: 60px;
            height: 60px;
            background: var(--gradient-primary);
            border-radius: var(--radius-lg);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            color: var(--white);
        }

        .hero-card-title {
            color: var(--white);
            font-size: 1.25rem;
        }

        .hero-card-subtitle {
            color: var(--gray-400);
            font-size: 0.875rem;
        }

        .hero-features {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }

        .hero-feature {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.75rem;
            background: rgba(255, 255, 255, 0.05);
            border-radius: var(--radius);
        }

        .hero-feature i {
            color: var(--primary-light);
            font-size: 1rem;
        }

        .hero-feature span {
            color: var(--gray-200);
            font-size: 0.875rem;
        }

        .floating-badge {
            position: absolute;
            background: var(--white);
            padding: 0.75rem 1.25rem;
            border-radius: var(--radius-full);
            display: flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: var(--shadow-lg);
            animation: float 3s ease-in-out infinite;
        }

        .floating-badge-1 {
            top: 0;
            right: 0;
            animation-delay: 0.5s;
        }

        .floating-badge-2 {
            bottom: 0;
            left: 0;
            animation-delay: 1s;
        }

        .floating-badge i {
            color: var(--primary);
        }

        .floating-badge span {
            font-weight: 600;
            color: var(--secondary);
            font-size: 0.875rem;
        }

        /* ============================================
           ABOUT SECTION
           ============================================ */
        .about {
            background: var(--gray-50);
            position: relative;
        }

        .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 5rem;
            align-items: center;
        }

        .about-image {
            position: relative;
        }

        .about-image-main {
            border-radius: var(--radius-2xl);
            overflow: hidden;
            box-shadow: var(--shadow-xl);
        }

        .about-image-main img {
            width: 100%;
            height: 500px;
            object-fit: cover;
        }

        .about-image-accent {
            position: absolute;
            width: 200px;
            height: 200px;
            background: var(--gradient-primary);
            border-radius: var(--radius-xl);
            bottom: -30px;
            right: -30px;
            z-index: -1;
            opacity: 0.5;
        }

        .about-experience {
            position: absolute;
            bottom: 30px;
            left: 30px;
            background: var(--white);
            padding: 1.5rem 2rem;
            border-radius: var(--radius-xl);
            box-shadow: var(--shadow-lg);
            text-align: center;
        }

        .about-experience-number {
            font-family: 'Poppins', sans-serif;
            font-size: 3rem;
            font-weight: 800;
            color: var(--primary);
        }

        .about-experience-text {
            font-size: 0.875rem;
            color: var(--gray-600);
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .about-content {
            max-width: 540px;
        }

        .section-label {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(28, 139, 43, 0.1);
            padding: 0.5rem 1rem;
            border-radius: var(--radius-full);
            font-size: 0.875rem;
            font-weight: 600;
            color: var(--primary);
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .section-label::before {
            content: '';
            width: 8px;
            height: 8px;
            background: var(--primary);
            border-radius: 50%;
        }

        .section-title {
            font-size: clamp(2rem, 4vw, 2.75rem);
            margin-bottom: 1.5rem;
            color: var(--secondary);
        }

        .section-description {
            font-size: 1.1rem;
            color: var(--gray-600);
            margin-bottom: 2rem;
            line-height: 1.8;
        }

        .about-features {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            margin-top: 2rem;
        }

        .about-feature {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
        }

        .about-feature-icon {
            width: 50px;
            height: 50px;
            background: var(--gradient-primary);
            border-radius: var(--radius-lg);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--white);
            font-size: 1.25rem;
            flex-shrink: 0;
        }

        .about-feature-content h4 {
            font-size: 1.1rem;
            margin-bottom: 0.25rem;
            color: var(--secondary);
        }

        .about-feature-content p {
            font-size: 0.9rem;
            color: var(--gray-500);
        }

        /* ============================================
           COURSES SECTION
           ============================================ */
        .courses {
            background: var(--white);
            position: relative;
            overflow: hidden;
        }

        .courses::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 400px;
            background: var(--gradient-dark);
            clip-path: polygon(0 0, 100% 0, 100% 70%, 0 100%);
        }

        .courses-header {
            position: relative;
            z-index: 1;
            text-align: center;
            max-width: 700px;
            margin: 0 auto 4rem;
        }

        .courses-header .section-label {
            background: rgba(255, 255, 255, 0.1);
            color: var(--primary-light);
        }

        .courses-header .section-label::before {
            background: var(--primary-light);
        }

        .courses-header .section-title {
            color: var(--white);
        }

        .courses-header .section-description {
            color: var(--gray-300);
        }

        .courses-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
            position: relative;
            z-index: 1;
        }

        .course-card {
            background: var(--white);
            border-radius: var(--radius-xl);
            overflow: hidden;
            box-shadow: var(--shadow-card);
            transition: var(--transition);
            position: relative;
        }

        .course-card:hover {
            transform: translateY(-10px);
            box-shadow: var(--shadow-card-hover);
        }

        .course-card-header {
            position: relative;
            padding: 2rem;
            background: linear-gradient(135deg, var(--accent) 0%, var(--accent-light) 100%);
            color: var(--white);
        }

        .course-card-header.green {
            background: var(--gradient-primary);
        }

        .course-card-header.blue {
            background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);
        }

        .course-card-header.orange {
            background: linear-gradient(135deg, #ea580c 0%, #f97316 100%);
        }

        .course-card-header.purple {
            background: linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%);
        }

        .course-card-header.teal {
            background: linear-gradient(135deg, #0d9488 0%, #14b8a6 100%);
        }

        .course-card-header.red {
            background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%);
        }

        .course-icon {
            width: 70px;
            height: 70px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: var(--radius-lg);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            margin-bottom: 1rem;
            backdrop-filter: blur(10px);
        }

        .course-badge {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            background: rgba(255, 255, 255, 0.2);
            padding: 0.375rem 0.75rem;
            border-radius: var(--radius-full);
            font-size: 0.75rem;
            font-weight: 600;
            backdrop-filter: blur(10px);
        }

        .course-card-title {
            font-size: 1.5rem;
            color: var(--white);
            margin-bottom: 0.5rem;
        }

        .course-card-subtitle {
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.8);
        }

        .course-card-body {
            padding: 2rem;
        }

        .course-description {
            color: var(--gray-600);
            font-size: 0.95rem;
            line-height: 1.7;
            margin-bottom: 1.5rem;
        }

        .course-highlights {
            list-style: none;
            margin-bottom: 1.5rem;
        }

        .course-highlights li {
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            padding: 0.5rem 0;
            font-size: 0.9rem;
            color: var(--gray-600);
        }

        .course-highlights li i {
            color: var(--primary);
            margin-top: 0.25rem;
        }

        .course-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 1.5rem;
            border-top: 1px solid var(--gray-100);
        }

        .course-meta-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.85rem;
            color: var(--gray-500);
        }

        .course-meta-item i {
            color: var(--primary);
        }

        .course-btn {
            padding: 0.75rem 1.5rem;
            font-size: 0.875rem;
        }

        /* ============================================
           FEATURES SECTION
           ============================================ */
        .features {
            background: var(--gray-50);
        }

        .features-header {
            text-align: center;
            max-width: 700px;
            margin: 0 auto 4rem;
        }

        .features-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 2rem;
        }

        .feature-card {
            background: var(--white);
            padding: 2.5rem;
            border-radius: var(--radius-xl);
            text-align: center;
            box-shadow: var(--shadow);
            transition: var(--transition);
            position: relative;
            overflow: hidden;
        }

        .feature-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: var(--gradient-primary);
            transform: scaleX(0);
            transition: var(--transition);
        }

        .feature-card:hover::before {
            transform: scaleX(1);
        }

        .feature-card:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow-lg);
        }

        .feature-icon {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, rgba(28, 139, 43, 0.1) 0%, rgba(40, 167, 69, 0.1) 100%);
            border-radius: var(--radius-xl);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
            font-size: 2rem;
            color: var(--primary);
            transition: var(--transition);
        }

        .feature-card:hover .feature-icon {
            background: var(--gradient-primary);
            color: var(--white);
            transform: scale(1.1);
        }

        .feature-title {
            font-size: 1.25rem;
            margin-bottom: 0.75rem;
            color: var(--secondary);
        }

        .feature-description {
            font-size: 0.95rem;
            color: var(--gray-500);
            line-height: 1.6;
        }

        /* ============================================
           TESTIMONIALS SECTION
           ============================================ */
        .testimonials {
            background: var(--gradient-dark);
            position: relative;
            overflow: hidden;
        }

        .testimonials::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .testimonials-header {
            text-align: center;
            max-width: 700px;
            margin: 0 auto 4rem;
            position: relative;
            z-index: 1;
        }

        .testimonials-header .section-label {
            background: rgba(28, 139, 43, 0.2);
            color: var(--primary-light);
        }

        .testimonials-header .section-label::before {
            background: var(--primary-light);
        }

        .testimonials-header .section-title {
            color: var(--white);
        }

        .testimonials-header .section-description {
            color: var(--gray-300);
        }

        .testimonials-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
            position: relative;
            z-index: 1;
        }

        .testimonial-card {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(20px);
            border-radius: var(--radius-xl);
            padding: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: var(--transition);
        }

        .testimonial-card:hover {
            background: rgba(255, 255, 255, 0.08);
            transform: translateY(-5px);
        }

        .testimonial-quote {
            font-size: 3rem;
            color: var(--primary);
            opacity: 0.3;
            margin-bottom: 1rem;
        }

        .testimonial-text {
            color: var(--gray-200);
            font-size: 1rem;
            line-height: 1.8;
            margin-bottom: 1.5rem;
            font-style: italic;
        }

        .testimonial-author {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .testimonial-avatar {
            width: 50px;
            height: 50px;
            background: var(--gradient-primary);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--white);
            font-weight: 700;
            font-size: 1.25rem;
        }

        .testimonial-info h4 {
            color: var(--white);
            font-size: 1rem;
            margin-bottom: 0.25rem;
        }

        .testimonial-info p {
            color: var(--gray-400);
            font-size: 0.85rem;
        }

        /* ============================================
           CTA SECTION
           ============================================ */
        .cta {
            background: var(--white);
            position: relative;
            overflow: hidden;
        }

        .cta-container {
            background: var(--gradient-primary);
            border-radius: var(--radius-2xl);
            padding: 4rem;
            position: relative;
            overflow: hidden;
        }

        .cta-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .cta-content {
            position: relative;
            z-index: 1;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .cta-text h2 {
            font-size: 2.5rem;
            color: var(--white);
            margin-bottom: 0.5rem;
        }

        .cta-text p {
            font-size: 1.1rem;
            color: rgba(255, 255, 255, 0.9);
        }

        .cta-buttons {
            display: flex;
            gap: 1rem;
        }

        /* ============================================
           FOOTER
           ============================================ */
        .footer {
            background: var(--secondary);
            color: var(--gray-300);
            padding: 5rem 0 2rem;
        }

        .footer-grid {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr 1fr;
            gap: 4rem;
            margin-bottom: 4rem;
        }

        .footer-brand .logo {
            margin-bottom: 1.5rem;
        }

        .footer-brand .logo-text {
            color: var(--white);
        }

        .footer-brand p {
            font-size: 0.95rem;
            line-height: 1.8;
            margin-bottom: 1.5rem;
        }

        .footer-social {
            display: flex;
            gap: 1rem;
        }

        .footer-social a {
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: var(--radius);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--gray-300);
            transition: var(--transition);
        }

        .footer-social a:hover {
            background: var(--primary);
            color: var(--white);
        }

        .footer-title {
            font-size: 1.1rem;
            color: var(--white);
            margin-bottom: 1.5rem;
        }

        .footer-links {
            list-style: none;
        }

        .footer-links li {
            margin-bottom: 0.75rem;
        }

        .footer-links a {
            color: var(--gray-400);
            font-size: 0.95rem;
            transition: var(--transition);
        }

        .footer-links a:hover {
            color: var(--primary-light);
            padding-left: 0.5rem;
        }

        .footer-contact-item {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            margin-bottom: 1rem;
        }

        .footer-contact-item i {
            color: var(--primary);
            margin-top: 0.25rem;
        }

        .footer-contact-item span {
            font-size: 0.95rem;
        }

        .footer-bottom {
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .footer-bottom p {
            font-size: 0.875rem;
            color: var(--gray-500);
        }

        .footer-bottom-links {
            display: flex;
            gap: 2rem;
        }

        .footer-bottom-links a {
            font-size: 0.875rem;
            color: var(--gray-500);
        }

        .footer-bottom-links a:hover {
            color: var(--primary-light);
        }

        /* ============================================
           RESPONSIVE STYLES
           ============================================ */
        @media (max-width: 1200px) {
            .features-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .testimonials-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .testimonials-grid .testimonial-card:last-child {
                grid-column: 1 / -1;
                max-width: 50%;
                margin: 0 auto;
            }
        }

        @media (max-width: 992px) {
            .nav-links {
                display: none;
            }
            
            .mobile-menu-btn {
                display: block;
            }
            
            .hero-content {
                grid-template-columns: 1fr;
                text-align: center;
            }
            
            .hero-description {
                margin-left: auto;
                margin-right: auto;
            }
            
            .hero-buttons {
                justify-content: center;
            }
            
            .hero-stats {
                justify-content: center;
            }
            
            .hero-visual {
                display: none;
            }
            
            .about-grid {
                grid-template-columns: 1fr;
                gap: 3rem;
            }
            
            .about-image {
                order: -1;
            }
            
            .about-content {
                max-width: 100%;
            }
            
            .footer-grid {
                grid-template-columns: 1fr 1fr;
                gap: 3rem;
            }
            
            .footer-brand {
                grid-column: 1 / -1;
            }
            
            .cta-content {
                flex-direction: column;
                text-align: center;
                gap: 2rem;
            }
        }

        @media (max-width: 768px) {
            .section, .section-lg {
                padding: 3rem 0;
            }
            
            .hero {
                min-height: auto;
                padding: 120px 0 60px;
            }
            
            .hero-title {
                font-size: 2.25rem;
            }
            
            .hero-stats {
                flex-wrap: wrap;
                gap: 2rem;
            }
            
            .hero-stat-number {
                font-size: 2rem;
            }
            
            .courses-grid {
                grid-template-columns: 1fr;
            }
            
            .features-grid {
                grid-template-columns: 1fr;
            }
            
            .testimonials-grid {
                grid-template-columns: 1fr;
            }
            
            .testimonials-grid .testimonial-card:last-child {
                max-width: 100%;
            }
            
            .about-features {
                grid-template-columns: 1fr;
            }
            
            .cta-container {
                padding: 2.5rem 1.5rem;
            }
            
            .cta-text h2 {
                font-size: 1.75rem;
            }
            
            .footer-grid {
                grid-template-columns: 1fr;
                text-align: center;
            }
            
            .footer-social {
                justify-content: center;
            }
            
            .footer-bottom {
                flex-direction: column;
                gap: 1rem;
                text-align: center;
            }
            
            .footer-bottom-links {
                flex-wrap: wrap;
                justify-content: center;
            }
        }

        @media (max-width: 480px) {
            .nav-cta {
                display: none;
            }
            
            .hero-buttons {
                flex-direction: column;
                width: 100%;
            }
            
            .hero-buttons .btn {
                width: 100%;
            }
            
            .cta-buttons {
                flex-direction: column;
                width: 100%;
            }
            
            .cta-buttons .btn {
                width: 100%;
            }
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header class="header" id="header">
        <div class="container">
            <nav class="nav">
                <a href="#" class="logo">
                    <div class="logo-icon">SL</div>
                    <span class="logo-text">Serve<span>Lead</span></span>
                </a>
                <ul class="nav-links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#courses">Courses</a></li>
                    <li><a href="#features">Why Us</a></li>
                    <li><a href="#testimonials">Testimonials</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
                <div class="nav-cta">
                    <a href="#courses" class="btn btn-outline">Browse Courses</a>
                    <a href="#contact" class="btn btn-primary">Get Started</a>
                </div>
                <button class="mobile-menu-btn" id="mobileMenuBtn">
                    <i class="fas fa-bars"></i>
                </button>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-bg-shapes">
            <div class="hero-shape hero-shape-1"></div>
            <div class="hero-shape hero-shape-2"></div>
            <div class="hero-shape hero-shape-3"></div>
        </div>
        <div class="container">
            <div class="hero-content">
                <div class="hero-text">
                    <div class="hero-badge">
                        <i class="fas fa-star"></i>
                        Premier Training Institution in Nigeria
                    </div>
                    <h1 class="hero-title">
                        Transform Your Career with <span class="highlight">World-Class Training</span>
                    </h1>
                    <p class="hero-description">
                        ServeLead Global delivers exceptional professional training programs designed to elevate your skills, accelerate your career growth, and unlock your full potential. Join thousands of professionals who have transformed their futures with us.
                    </p>
                    <div class="hero-buttons">
                        <a href="#courses" class="btn btn-primary btn-lg">
                            <i class="fas fa-play-circle"></i>
                            Explore Courses
                        </a>
                        <a href="#about" class="btn btn-white btn-lg">
                            <i class="fas fa-info-circle"></i>
                            Learn More
                        </a>
                    </div>
                    <div class="hero-stats">
                        <div class="hero-stat">
                            <div class="hero-stat-number">5000+</div>
                            <div class="hero-stat-label">Trained Professionals</div>
                        </div>
                        <div class="hero-stat">
                            <div class="hero-stat-number">50+</div>
                            <div class="hero-stat-label">Expert Trainers</div>
                        </div>
                        <div class="hero-stat">
                            <div class="hero-stat-number">95%</div>
                            <div class="hero-stat-label">Success Rate</div>
                        </div>
                    </div>
                </div>
                <div class="hero-visual">
                    <div class="hero-image-container">
                        <div class="hero-image-bg"></div>
                        <div class="hero-card">
                            <div class="hero-card-header">
                                <div class="hero-card-icon">
                                    <i class="fas fa-graduation-cap"></i>
                                </div>
                                <div>
                                    <h3 class="hero-card-title">Next Cohort</h3>
                                    <p class="hero-card-subtitle">Starting Soon</p>
                                </div>
                            </div>
                            <div class="hero-features">
                                <div class="hero-feature">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Industry Experts</span>
                                </div>
                                <div class="hero-feature">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Certifications</span>
                                </div>
                                <div class="hero-feature">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Hands-on Projects</span>
                                </div>
                                <div class="hero-feature">
                                    <i class="fas fa-check-circle"></i>
                                    <span>Job Placement</span>
                                </div>
                            </div>
                        </div>
                        <div class="floating-badge floating-badge-1">
                            <i class="fas fa-trophy"></i>
                            <span>Best Training 2024</span>
                        </div>
                        <div class="floating-badge floating-badge-2">
                            <i class="fas fa-users"></i>
                            <span>5000+ Alumni</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section class="about section-lg" id="about">
        <div class="container">
            <div class="about-grid">
                <div class="about-image">
                    <div class="about-image-main">
                        <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Training Session">
                    </div>
                    <div class="about-image-accent"></div>
                    <div class="about-experience">
                        <div class="about-experience-number">6+</div>
                        <div class="about-experience-text">Years Experience</div>
                    </div>
                </div>
                <div class="about-content">
                    <span class="section-label">About Us</span>
                    <h2 class="section-title">Empowering Professionals Through Excellence in Training</h2>
                    <p class="section-description">
                        Founded in February 2019, ServeLead Global (derived from "Servant Leadership") is a premier consulting and business development company based in Abuja, Nigeria. We are committed to helping local and international organizations establish and expand their businesses while developing the next generation of leaders.
                    </p>
                    <p class="section-description">
                        Our training programs combine cutting-edge methodologies with practical, hands-on experience to ensure every participant gains skills that are immediately applicable in their professional lives. We believe in the power of servant leadership to transform organizations and communities.
                    </p>
                    <div class="about-features">
                        <div class="about-feature">
                            <div class="about-feature-icon">
                                <i class="fas fa-award"></i>
                            </div>
                            <div class="about-feature-content">
                                <h4>Certified Programs</h4>
                                <p>Industry-recognized certifications</p>
                            </div>
                        </div>
                        <div class="about-feature">
                            <div class="about-feature-icon">
                                <i class="fas fa-chalkboard-teacher"></i>
                            </div>
                            <div class="about-feature-content">
                                <h4>Expert Instructors</h4>
                                <p>Learn from industry leaders</p>
                            </div>
                        </div>
                        <div class="about-feature">
                            <div class="about-feature-icon">
                                <i class="fas fa-laptop-code"></i>
                            </div>
                            <div class="about-feature-content">
                                <h4>Practical Learning</h4>
                                <p>Hands-on project experience</p>
                            </div>
                        </div>
                        <div class="about-feature">
                            <div class="about-feature-icon">
                                <i class="fas fa-briefcase"></i>
                            </div>
                            <div class="about-feature-content">
                                <h4>Career Support</h4>
                                <p>Job placement assistance</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Courses Section -->
    <section class="courses section-lg" id="courses">
        <div class="container">
            <div class="courses-header">
                <span class="section-label">Our Programs</span>
                <h2 class="section-title">Professional Training Courses</h2>
                <p class="section-description">
                    Discover our comprehensive range of training programs designed to equip you with the skills and knowledge needed to excel in today's competitive landscape.
                </p>
            </div>
            <div class="courses-grid">
                <!-- Course 1: Leadership Development -->
                <div class="course-card">
                    <div class="course-card-header green">
                        <span class="course-badge">Popular</span>
                        <div class="course-icon">
                            <i class="fas fa-users-cog"></i>
                        </div>
                        <h3 class="course-card-title">Leadership Development</h3>
                        <p class="course-card-subtitle">Master the art of effective leadership</p>
                    </div>
                    <div class="course-card-body">
                        <p class="course-description">
                            Transform your leadership capabilities with our comprehensive program designed for current and aspiring leaders. Learn to inspire teams, drive organizational change, and create lasting impact through servant leadership principles. This program combines theoretical foundations with practical applications to develop well-rounded leaders.
                        </p>
                        <ul class="course-highlights">
                            <li><i class="fas fa-check"></i> Strategic thinking and decision-making frameworks</li>
                            <li><i class="fas fa-check"></i> Team building and motivation techniques</li>
                            <li><i class="fas fa-check"></i> Change management and organizational culture</li>
                            <li><i class="fas fa-check"></i> Emotional intelligence in leadership</li>
                        </ul>
                        <div class="course-meta">
                            <div class="course-meta-item">
                                <i class="fas fa-clock"></i>
                                <span>8 Weeks</span>
                            </div>
                            <div class="course-meta-item">
                                <i class="fas fa-signal"></i>
                                <span>Intermediate</span>
                            </div>
                            <a href="#contact" class="btn btn-primary course-btn">Enroll Now</a>
                        </div>
                    </div>
                </div>

                <!-- Course 2: Data Analytics -->
                <div class="course-card">
                    <div class="course-card-header blue">
                        <span class="course-badge">In-Demand</span>
                        <div class="course-icon">
                            <i class="fas fa-chart-line"></i>
                        </div>
                        <h3 class="course-card-title">Data Analytics</h3>
                        <p class="course-card-subtitle">Turn data into actionable insights</p>
                    </div>
                    <div class="course-card-body">
                        <p class="course-description">
                            Master the skills to analyze, interpret, and visualize data to drive business decisions. This comprehensive program covers statistical analysis, data visualization tools, and predictive analytics techniques. You'll work with real-world datasets and industry-standard tools to build a portfolio that showcases your analytical prowess.
                        </p>
                        <ul class="course-highlights">
                            <li><i class="fas fa-check"></i> Excel, SQL, and Python for data analysis</li>
                            <li><i class="fas fa-check"></i> Tableau and Power BI visualization</li>
                            <li><i class="fas fa-check"></i> Statistical analysis and hypothesis testing</li>
                            <li><i class="fas fa-check"></i> Business intelligence and reporting</li>
                        </ul>
                        <div class="course-meta">
                            <div class="course-meta-item">
                                <i class="fas fa-clock"></i>
                                <span>12 Weeks</span>
                            </div>
                            <div class="course-meta-item">
                                <i class="fas fa-signal"></i>
                                <span>Beginner-Advanced</span>
                            </div>
                            <a href="#contact" class="btn btn-primary course-btn">Enroll Now</a>
                        </div>
                    </div>
                </div>

                <!-- Course 3: Software Development -->
                <div class="course-card">
                    <div class="course-card-header purple">
                        <div class="course-icon">
                            <i class="fas fa-code"></i>
                        </div>
                        <h3 class="course-card-title">Software Development</h3>
                        <p class="course-card-subtitle">Build modern applications from scratch</p>
                    </div>
                    <div class="course-card-body">
                        <p class="course-description">
                            Launch your career in software development with our immersive program covering full-stack web development. From fundamental programming concepts to advanced frameworks, you'll learn to build scalable, secure, and user-friendly applications. Our curriculum is constantly updated to reflect industry trends and employer demands.
                        </p>
                        <ul class="course-highlights">
                            <li><i class="fas fa-check"></i> HTML, CSS, JavaScript fundamentals</li>
                            <li><i class="fas fa-check"></i> React, Node.js, and modern frameworks</li>
                            <li><i class="fas fa-check"></i> Database design and management</li>
                            <li><i class="fas fa-check"></i> Version control and collaboration</li>
                        </ul>
                        <div class="course-meta">
                            <div class="course-meta-item">
                                <i class="fas fa-clock"></i>
                                <span>16 Weeks</span>
                            </div>
                            <div class="course-meta-item">
                                <i class="fas fa-signal"></i>
                                <span>Beginner</span>
                            </div>
                            <a href="#contact" class="btn btn-primary course-btn">Enroll Now</a>
                        </div>
                    </div>
                </div>

                <!-- Course 4: Digital Marketing -->
                <div class="course-card">
                    <div class="course-card-header orange">
                        <div class="course-icon">
                            <i class="fas fa-bullhorn"></i>
                        </div>
                        <h3 class="course-card-title">Digital Marketing</h3>
                        <p class="course-card-subtitle">Master the digital marketing landscape</p>
                    </div>
                    <div class="course-card-body">
                        <p class="course-description">
                            Learn to create and execute powerful digital marketing strategies that drive results. This program covers SEO, social media marketing, content strategy, email marketing, and paid advertising. You'll develop skills to build brand awareness, generate leads, and measure marketing ROI effectively across digital channels.
                        </p>
                        <ul class="course-highlights">
                            <li><i class="fas fa-check"></i> SEO and SEM strategies</li>
                            <li><i class="fas fa-check"></i> Social media marketing and advertising</li>
                            <li><i class="fas fa-check"></i> Content marketing and copywriting</li>
                            <li><i class="fas fa-check"></i> Analytics and performance tracking</li>
                        </ul>
                        <div class="course-meta">
                            <div class="course-meta-item">
                                <i class="fas fa-clock"></i>
                                <span>10 Weeks</span>
                            </div>
                            <div class="course-meta-item">
                                <i class="fas fa-signal"></i>
                                <span>Beginner</span>
                            </div>
                            <a href="#contact" class="btn btn-primary course-btn">Enroll Now</a>
                        </div>
                    </div>
                </div>

                <!-- Course 5: UI/UX Design -->
                <div class="course-card">
                    <div class="course-card-header teal">
                        <div class="course-icon">
                            <i class="fas fa-pencil-ruler"></i>
                        </div>
                        <h3 class="course-card-title">UI/UX Design</h3>
                        <p class="course-card-subtitle">Create beautiful user experiences</p>
                    </div>
                    <div class="course-card-body">
                        <p class="course-description">
                            Learn to design intuitive and visually stunning digital products that users love. This comprehensive program covers user research, wireframing, prototyping, and visual design principles. You'll master industry-standard tools and develop a portfolio of projects that demonstrate your ability to solve real user problems.
                        </p>
                        <ul class="course-highlights">
                            <li><i class="fas fa-check"></i> User research and persona development</li>
                            <li><i class="fas fa-check"></i> Wireframing and prototyping with Figma</li>
                            <li><i class="fas fa-check"></i> Visual design principles and systems</li>
                            <li><i class="fas fa-check"></i> Usability testing and iteration</li>
                        </ul>
                        <div class="course-meta">
                            <div class="course-meta-item">
                                <i class="fas fa-clock"></i>
                                <span>10 Weeks</span>
                            </div>
                            <div class="course-meta-item">
                                <i class="fas fa-signal"></i>
                                <span>Beginner</span>
                            </div>
                            <a href="#contact" class="btn btn-primary course-btn">Enroll Now</a>
                        </div>
                    </div>
                </div>

                <!-- Course 6: Cybersecurity -->
                <div class="course-card">
                    <div class="course-card-header red">
                        <span class="course-badge">New</span>
                        <div class="course-icon">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <h3 class="course-card-title">Cybersecurity</h3>
                        <p class="course-card-subtitle">Protect digital assets and systems</p>
                    </div>
                    <div class="course-card-body">
                        <p class="course-description">
                            Enter the high-demand field of cybersecurity with our comprehensive program. Learn to protect organizations from cyber threats, conduct security assessments, and implement robust security measures. This program prepares you for industry certifications and equips you with practical skills for real-world security challenges.
                        </p>
                        <ul class="course-highlights">
                            <li><i class="fas fa-check"></i> Network security and protocols</li>
                            <li><i class="fas fa-check"></i> Ethical hacking and penetration testing</li>
                            <li><i class="fas fa-check"></i> Security operations and incident response</li>
                            <li><i class="fas fa-check"></i> Compliance and risk management</li>
                        </ul>
                        <div class="course-meta">
                            <div class="course-meta-item">
                                <i class="fas fa-clock"></i>
                                <span>14 Weeks</span>
                            </div>
                            <div class="course-meta-item">
                                <i class="fas fa-signal"></i>
                                <span>Intermediate</span>
                            </div>
                            <a href="#contact" class="btn btn-primary course-btn">Enroll Now</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="features section-lg" id="features">
        <div class="container">
            <div class="features-header">
                <span class="section-label">Why Choose Us</span>
                <h2 class="section-title">The ServeLead Advantage</h2>
                <p class="section-description">
                    We're committed to your success. Here's what sets our training programs apart and ensures you get the most value from your learning journey.
                </p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-user-tie"></i>
                    </div>
                    <h3 class="feature-title">Expert Instructors</h3>
                    <p class="feature-description">
                        Learn from industry professionals with years of real-world experience who bring practical insights to every session.
                    </p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-hands-helping"></i>
                    </div>
                    <h3 class="feature-title">Hands-On Learning</h3>
                    <p class="feature-description">
                        Practice what you learn with real-world projects, case studies, and interactive exercises that build practical skills.
                    </p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-certificate"></i>
                    </div>
                    <h3 class="feature-title">Recognized Certificates</h3>
                    <p class="feature-description">
                        Earn industry-recognized certifications that validate your skills and enhance your professional credibility.
                    </p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-headset"></i>
                    </div>
                    <h3 class="feature-title">Career Support</h3>
                    <p class="feature-description">
                        Get dedicated career guidance, resume reviews, interview preparation, and job placement assistance.
                    </p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-laptop-house"></i>
                    </div>
                    <h3 class="feature-title">Flexible Learning</h3>
                    <p class="feature-description">
                        Choose between in-person sessions, virtual classes, or hybrid options to fit your schedule and learning style.
                    </p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-network-wired"></i>
                    </div>
                    <h3 class="feature-title">Networking Events</h3>
                    <p class="feature-description">
                        Connect with fellow professionals, alumni, and industry leaders through exclusive networking events.
                    </p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-redo-alt"></i>
                    </div>
                    <h3 class="feature-title">Lifetime Access</h3>
                    <p class="feature-description">
                        Get lifetime access to course materials, updates, and our alumni community for continuous learning.
                    </p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-money-bill-wave"></i>
                    </div>
                    <h3 class="feature-title">Affordable Pricing</h3>
                    <p class="feature-description">
                        Quality education shouldn't break the bank. We offer competitive pricing and flexible payment plans.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials section-lg" id="testimonials">
        <div class="container">
            <div class="testimonials-header">
                <span class="section-label">Testimonials</span>
                <h2 class="section-title">What Our Alumni Say</h2>
                <p class="section-description">
                    Hear from professionals who have transformed their careers through our training programs.
                </p>
            </div>
            <div class="testimonials-grid">
                <div class="testimonial-card">
                    <div class="testimonial-quote">
                        <i class="fas fa-quote-left"></i>
                    </div>
                    <p class="testimonial-text">
                        "The Leadership Development program completely transformed my approach to management. The practical frameworks and real-world case studies gave me tools I use every single day. I was promoted to Senior Manager just three months after completing the program!"
                    </p>
                    <div class="testimonial-author">
                        <div class="testimonial-avatar">AO</div>
                        <div class="testimonial-info">
                            <h4>Adaeze Okonkwo</h4>
                            <p>Senior Manager, Tech Firm</p>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <div class="testimonial-quote">
                        <i class="fas fa-quote-left"></i>
                    </div>
                    <p class="testimonial-text">
                        "I transitioned from accounting to data analytics thanks to ServeLead's comprehensive program. The instructors were patient, the curriculum was practical, and the career support helped me land my dream job. Best investment I've ever made in myself."
                    </p>
                    <div class="testimonial-author">
                        <div class="testimonial-avatar">CI</div>
                        <div class="testimonial-info">
                            <h4>Chukwuemeka Ibeh</h4>
                            <p>Data Analyst, Fintech Company</p>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <div class="testimonial-quote">
                        <i class="fas fa-quote-left"></i>
                    </div>
                    <p class="testimonial-text">
                        "The Digital Marketing course gave me the skills to grow my business's online presence exponentially. Within six months, our social media following grew by 300% and our revenue increased by 150%. The ROI on this training is incredible!"
                    </p>
                    <div class="testimonial-author">
                        <div class="testimonial-avatar">FK</div>
                        <div class="testimonial-info">
                            <h4>Fatima Khalid</h4>
                            <p>Business Owner, Retail</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta section-lg" id="contact">
        <div class="container">
            <div class="cta-container">
                <div class="cta-content">
                    <div class="cta-text">
                        <h2>Ready to Transform Your Future?</h2>
                        <p>Join our next cohort and start your journey to professional excellence today.</p>
                    </div>
                    <div class="cta-buttons">
                        <a href="mailto:info@serveleadglobal.net" class="btn btn-white btn-lg">
                            <i class="fas fa-envelope"></i>
                            Contact Us
                        </a>
                        <a href="https://serveleadglobal.net" class="btn btn-outline btn-lg" style="border-color: white; color: white;">
                            <i class="fas fa-globe"></i>
                            Visit Website
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="#" class="logo">
                        <div class="logo-icon">SL</div>
                        <span class="logo-text">Serve<span>Lead</span></span>
                    </a>
                    <p>ServeLead Global is a consulting and business development company committed to helping local and international organizations establish and expand their businesses in Nigeria through world-class training and development programs.</p>
                    <div class="footer-social">
                        <a href="https://facebook.com/ServeleadGlobal" target="_blank"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://x.com/ServeleadGlobal" target="_blank"><i class="fab fa-twitter"></i></a>
                        <a href="https://ng.linkedin.com/company/servelead-global" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://instagram.com/serveleadglobal" target="_blank"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>
                <div class="footer-column">
                    <h4 class="footer-title">Quick Links</h4>
                    <ul class="footer-links">
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#courses">Our Courses</a></li>
                        <li><a href="#features">Why Choose Us</a></li>
                        <li><a href="#testimonials">Testimonials</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h4 class="footer-title">Training Programs</h4>
                    <ul class="footer-links">
                        <li><a href="#courses">Leadership Development</a></li>
                        <li><a href="#courses">Data Analytics</a></li>
                        <li><a href="#courses">Software Development</a></li>
                        <li><a href="#courses">Digital Marketing</a></li>
                        <li><a href="#courses">UI/UX Design</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h4 class="footer-title">Contact Info</h4>
                    <div class="footer-contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>Abuja, Nigeria</span>
                    </div>
                    <div class="footer-contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>info@serveleadglobal.net</span>
                    </div>
                    <div class="footer-contact-item">
                        <i class="fas fa-globe"></i>
                        <span>www.serveleadglobal.net</span>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 ServeLead Global. All rights reserved.</p>
                <div class="footer-bottom-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>

    <!-- JavaScript for Header Scroll Effect -->
    <script>
        // Header scroll effect
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.course-card, .feature-card, .testimonial-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    </script>
</body>
</html>
    ` }} />
  )
}
