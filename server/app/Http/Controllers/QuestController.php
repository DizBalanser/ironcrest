<?php
namespace App\Http\Controllers;

use App\Http\Resources\QuestResource;
use App\Models\Quest;
use Illuminate\Http\Request;

class QuestController extends Controller
{
    public function index(Request $request)
    {
        $q = Quest::with('commander')->withCount('entries');
        if ($request->has('difficulty')) $q->where('difficulty', $request->difficulty);
        if ($request->has('type')) $q->where('type', $request->type);
        if ($request->boolean('active', true)) $q->where('is_active', true);
        return QuestResource::collection($q->orderByDesc('created_at')->get());
    }

    public function show(Quest $quest)
    {
        $quest->load('commander')->loadCount('entries');
        return new QuestResource($quest);
    }
}
