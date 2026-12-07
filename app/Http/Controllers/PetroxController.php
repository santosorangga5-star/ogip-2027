<?php

namespace App\Http\Controllers;

use App\Models\Competition;
use Illuminate\View\View;

class PetroxController extends Controller
{
    public function home(): View
    {
        $dbComps = Competition::where('is_active', true)->get()->keyBy('slug');
        $ogip = config('petrox');
        $ogip['competitions'] = collect($ogip['competitions'])->map(function (array $c) use ($dbComps) {
            $db = $dbComps->get($c['slug']);
            $c['fee_idr'] = $db ? $db->fee_idr : 250000;
            $c['fee_usd'] = $db ? $db->fee_usd : 25;
            return $c;
        })->all();

        return view('home', ['ogip' => $ogip]);
    }

    public function competition(string $slug): View
    {
        $dbComps = Competition::where('is_active', true)->get()->keyBy('slug');
        $competitions = collect(config('petrox.competitions'))->map(function (array $c) use ($dbComps) {
            $db = $dbComps->get($c['slug']);
            $c['fee_idr'] = $db ? $db->fee_idr : 250000;
            $c['fee_usd'] = $db ? $db->fee_usd : 25;
            return $c;
        });

        $comp = $competitions->firstWhere('slug', $slug);
        abort_unless($comp, 404);

        return view('competition-detail', [
            'ogip' => config('petrox'),
            'comp' => $comp,
            'others' => $competitions->where('slug', '!=', $slug)->values()->all(),
        ]);
    }
}
