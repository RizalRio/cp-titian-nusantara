<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use App\Models\TeamMember;
use App\Models\Impact;
use App\Models\Testimonial;
use App\Models\Partner;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password'), // Hash the password
            'remember_token' => Str::random(10),
        ]);

        // Site Settings
        $settings = [
            ['key' => 'site_name', 'value' => 'Titian Nusantara', 'type' => 'text', 'group' => 'general'],
            ['key' => 'site_tagline', 'value' => 'Manusia sebagai pusat, keberagaman sebagai kekuatan, dan perjalanan sebagai makna.', 'type' => 'textarea', 'group' => 'general'],
            ['key' => 'address', 'value' => 'Jl. Harmoni No. 45, Jakarta Pusat, Indonesia 10130', 'type' => 'textarea', 'group' => 'contact'],
            ['key' => 'phone', 'value' => '+62 21 123 456', 'type' => 'text', 'group' => 'contact'],
            ['key' => 'email', 'value' => 'halo@titiannusantara.id', 'type' => 'text', 'group' => 'contact'],
            ['key' => 'instagram', 'value' => 'https://instagram.com/titiannusantara', 'type' => 'text', 'group' => 'social'],
            ['key' => 'linkedin', 'value' => 'https://linkedin.com/company/titiannusantara', 'type' => 'text', 'group' => 'social'],
        ];
        foreach ($settings as $setting) {
            SiteSetting::create($setting);
        }

        // Team Members
        $team = [
            ['name' => 'Rina Wijaya', 'role' => 'Founder & CEO', 'quote' => 'Perubahan dimulai dari langkah kecil yang konsisten.', 'sort_order' => 1],
            ['name' => 'Budi Santoso', 'role' => 'Chief Impact Officer', 'quote' => 'Dampak nyata lahir dari kolaborasi yang tulus.', 'sort_order' => 2],
            ['name' => 'Maya Kusuma', 'role' => 'Head of Programs', 'quote' => 'Setiap individu punya potensi untuk berkontribusi.', 'sort_order' => 3],
            ['name' => 'Andi Pratama', 'role' => 'Community Lead', 'quote' => 'Komunitas kuat dibangun dari kepercayaan.', 'sort_order' => 4],
        ];
        foreach ($team as $member) {
            TeamMember::create($member);
        }

        // Impacts
        $impacts = [
            ['title' => 'Jaringan Desa Sejahtera', 'year' => '2025', 'location' => 'Nusa Tenggara Timur', 'metric' => '1,200+', 'metric_label' => 'Penerima Manfaat', 'sort_order' => 1],
            ['title' => 'Program Kesehatan Mental', 'year' => '2024', 'location' => 'Jawa Tengah', 'metric' => '850+', 'metric_label' => 'Peserta Aktif', 'sort_order' => 2],
            ['title' => 'Pelatihan Ekonomi Kreatif', 'year' => '2024', 'location' => 'Sulawesi Selatan', 'metric' => '500+', 'metric_label' => 'UMKM Terdampak', 'sort_order' => 3],
            ['title' => 'Festival Budaya Nusantara', 'year' => '2023', 'location' => 'Multi-Region', 'metric' => '10K+', 'metric_label' => 'Pengunjung', 'sort_order' => 4],
        ];
        foreach ($impacts as $impact) {
            Impact::create($impact);
        }

        // Testimonials
        $testimonials = [
            ['quote' => 'Titian Nusantara membawa pendekatan yang sangat berbeda. Mereka benar-benar mendengarkan dan memahami kebutuhan komunitas kami.', 'name' => 'Ibu Sari Dewi', 'role' => 'Kepala Desa, Nusa Tenggara Timur', 'program' => 'Jaringan Desa Sejahtera', 'sort_order' => 1],
            ['quote' => 'Program kesehatan mental yang mereka fasilitasi telah mengubah cara pandang masyarakat kami tentang wellbeing.', 'name' => 'Bapak Andi Wijaya', 'role' => 'Tokoh Masyarakat, Jawa Tengah', 'program' => 'Program Kesehatan Mental Komunitas', 'sort_order' => 2],
            ['quote' => 'Kolaborasi dengan Titian Nusantara adalah salah satu keputusan terbaik kami. Impact-nya terasa nyata.', 'name' => 'Dr. Maya Kusuma', 'role' => 'Direktur, Yayasan Harapan Bangsa', 'program' => 'Partnership Program', 'sort_order' => 3],
        ];
        foreach ($testimonials as $testimonial) {
            Testimonial::create($testimonial);
        }

        // Partners
        $partners = [
            ['name' => 'Kementerian Sosial RI', 'abbreviation' => 'KEMENSOS', 'sort_order' => 1],
            ['name' => 'UNICEF Indonesia', 'abbreviation' => 'UNICEF', 'sort_order' => 2],
            ['name' => 'World Bank', 'abbreviation' => 'WB', 'sort_order' => 3],
            ['name' => 'Ford Foundation', 'abbreviation' => 'FF', 'sort_order' => 4],
            ['name' => 'Yayasan Hasanah', 'abbreviation' => 'YH', 'sort_order' => 5],
            ['name' => 'Bank Mandiri', 'abbreviation' => 'BM', 'sort_order' => 6],
        ];
        foreach ($partners as $partner) {
            Partner::create($partner);
        }
    }
}
