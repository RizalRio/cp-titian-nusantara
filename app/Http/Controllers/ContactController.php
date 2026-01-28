<?php

namespace App\Http\Controllers;

use App\Models\ContactSubmission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ContactController extends Controller
{
    public function submit(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        try {
            // Store in database
            ContactSubmission::create($validated);
            
            // Log the submission
            Log::info('Contact form submitted', $validated);
            
            return back()->with('success', 'Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
            
        } catch (\Exception $e) {
            Log::error('Contact form error', ['error' => $e->getMessage()]);
            
            return back()->with('error', 'Terjadi kesalahan. Silakan coba lagi.');
        }
    }
}
