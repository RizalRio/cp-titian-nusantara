<?php

use App\Http\Controllers\ContactController;
use App\Models\Impact;
use App\Models\Partner;
use App\Models\SiteSetting;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'settings' => SiteSetting::getAllSettings(),
        'teamMembers' => TeamMember::active()->ordered()->get(),
        'impacts' => Impact::active()->ordered()->get(),
        'testimonials' => Testimonial::active()->ordered()->get(),
        'partners' => Partner::active()->ordered()->get(),
    ]);
});

// Contact form submission
Route::post('/contact', [ContactController::class, 'submit'])->name('contact.submit');

// 404 fallback
Route::fallback(function () {
    return Inertia::render('Error404');
});
