# Titian Nusantara - Company Profile Platform

**Titian Nusantara** is a modern, dynamic, and content-driven Company Profile platform designed to showcase our vision, mission, social impact, and ecosystem. Built with a "Hybrid" approach, it combines the speed and interactivity of a Single Page Application (SPA) with the robustness of the Laravel ecosystem.

## 🚀 Key Features

*   **Modern Tech Stack**: Built on **Laravel 12** and **React 19** (via Inertia.js 2.0).
*   **Dynamic Content Management**: Fully integrated **FilamentPHP Admin Panel** allows non-technical users to manage all content.
*   **Responsive Design**: Utilizes **Tailwind CSS v4** for a mobile-first, adaptive layout.
*   **Smooth UX**: Enhanced simple navigation with **Framer Motion** animations and **Lenis** smooth scrolling.
*   **SEO Optimized**: Dynamic meta tag management for better search engine visibility.

## 🛠 Tech Stack

*   **Backend**: Laravel 12.x
*   **Frontend**: React 19, Inertia.js 2.0
*   **Admin Panel**: FilamentPHP 3.3
*   **Styling**: Tailwind CSS v4.0
*   **Database**: MySQL / MariaDB
*   **Bundler**: Vite 7.x

## 🧩 Modules & Functionality

The application includes several dynamic modules manageable via the Admin Panel:

*   **Site Settings**: Global configuration for Logo, Site Name, Tagline, and Social Media links.
*   **Team Members**: Manage team profiles (Photo, Name, Position, LinkedIn).
*   **Impacts**: Showcase portfolios and social impact initiatives.
*   **Partners**: Manage partner logos and collaborations.
*   **Testimonials**: highlighted reviews or quotes from partners/clients.
*   **Contact Form**: Messages submitted via the frontend are stored in the database (`contact_submissions`) for admin review.

## ⚙️ Prerequisites

Ensure your environment meets the following requirements:

*   **PHP**: >= 8.2
*   **Node.js**: >= 20
*   **Composer**
*   **MySQL/MariaDB**

## 📦 Installation Guide

Follow these steps to set up the project locally:

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/StartInc/cp-titian-nusantara.git
    cd cp-titian-nusantara
    ```

2.  **Install Dependencies**
    ```bash
    composer install
    npm install
    ```

3.  **Environment Configuration**
    Copy the example environment file and configure your database settings:
    ```bash
    cp .env.example .env
    ```
    Edit `.env` and set your database credentials (`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).

4.  **Setup Application**
    Generate the app key, run migrations, seed default data, and link storage:
    ```bash
    php artisan key:generate
    php artisan migrate --seed
    php artisan storage:link
    ```

5.  **Build Assets**
    Start the development server:
    ```bash
    npm run dev
    # OR for production build
    npm run build
    ```

6.  **Serve Application**
    ```bash
    php artisan serve
    ```

## 🔐 Admin Panel Access

Manage the website content by accessing the Filament Admin Panel:

*   **URL**: `http://localhost:8000/admin`
*   **Login**: Use the credentials defined in `DatabaseSeeder` or create a new user:
    ```bash
    php artisan make:filament-user
    ```

## 📄 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
