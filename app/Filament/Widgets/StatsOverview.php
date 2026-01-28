<?php

namespace App\Filament\Widgets;

use App\Models\ContactSubmission;
use App\Models\Impact;
use App\Models\Partner;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        return [
            Stat::make('Tim Aktif', TeamMember::active()->count())
                ->description('Anggota tim')
                ->descriptionIcon('heroicon-o-users')
                ->color('success')
                ->chart([7, 3, 4, 5, 6, 3, 5]),

            Stat::make('Jejak Karya', Impact::active()->count())
                ->description('Portfolio aktif')
                ->descriptionIcon('heroicon-o-chart-bar')
                ->color('info')
                ->chart([3, 5, 7, 6, 8, 9, 10]),

            Stat::make('Testimoni', Testimonial::active()->count())
                ->description('Testimoni aktif')
                ->descriptionIcon('heroicon-o-chat-bubble-bottom-center-text')
                ->color('warning')
                ->chart([2, 4, 6, 5, 7, 8, 9]),

            Stat::make('Mitra', Partner::active()->count())
                ->description('Partner aktif')
                ->descriptionIcon('heroicon-o-building-office')
                ->color('primary')
                ->chart([4, 5, 6, 7, 8, 9, 10]),
        ];
    }
}
