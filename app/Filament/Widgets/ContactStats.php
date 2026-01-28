<?php

namespace App\Filament\Widgets;

use App\Models\ContactSubmission;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class ContactStats extends BaseWidget
{
    protected static ?int $sort = 2;

    protected function getStats(): array
    {
        $newMessages = ContactSubmission::new()->count();
        $totalMessages = ContactSubmission::count();
        $todayMessages = ContactSubmission::whereDate('created_at', today())->count();

        return [
            Stat::make('Pesan Baru', $newMessages)
                ->description('Belum dibaca')
                ->descriptionIcon('heroicon-o-envelope')
                ->color($newMessages > 0 ? 'danger' : 'success'),

            Stat::make('Total Pesan', $totalMessages)
                ->description('Semua pesan masuk')
                ->descriptionIcon('heroicon-o-inbox'),

            Stat::make('Hari Ini', $todayMessages)
                ->description('Pesan masuk hari ini')
                ->descriptionIcon('heroicon-o-calendar'),
        ];
    }
}
