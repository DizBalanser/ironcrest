<?php
namespace App\Http\Controllers;

use App\Http\Resources\OrderResource;
use App\Http\Resources\QuestResource;
use App\Models\Order;
use App\Models\Quest;
use App\Models\QuestEntry;
use Illuminate\Http\Request;

class CommanderController extends Controller
{
    public function myOrder(Request $request)
    {
        $order = Order::where('commander_id', $request->user()->id)->with('members')->withCount('members')->first();
        return $order ? new OrderResource($order) : response()->json(null);
    }

    public function createOrder(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:orders',
            'motto' => 'nullable|string',
        ]);
        $validated['commander_id'] = $request->user()->id;
        $order = Order::create($validated);
        return new OrderResource($order);
    }

    public function updateOrder(Request $request)
    {
        $order = Order::where('commander_id', $request->user()->id)->firstOrFail();
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255|unique:orders,name,' . $order->id,
            'motto' => 'nullable|string',
            'is_recruiting' => 'sometimes|boolean',
        ]);
        $order->update($validated);
        return new OrderResource($order);
    }

    public function roster(Request $request)
    {
        $order = Order::where('commander_id', $request->user()->id)->with('members.knightProfile')->firstOrFail();
        return response()->json($order->members);
    }

    public function myQuests(Request $request)
    {
        return QuestResource::collection(Quest::where('commander_id', $request->user()->id)->withCount('entries')->get());
    }

    public function storeQuest(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|in:solo,party',
            'difficulty' => 'required|in:easy,medium,hard,elite',
            'min_rank' => 'sometimes|in:squire,knight,elite,champion',
            'max_party' => 'sometimes|integer|min:1|max:10',
            'reward_gold' => 'required|integer|min:0',
            'reward_xp' => 'required|integer|min:0',
        ]);
        $validated['commander_id'] = $request->user()->id;
        $quest = Quest::create($validated);
        return new QuestResource($quest);
    }

    public function updateQuest(Request $request, Quest $quest)
    {
        if ($quest->commander_id !== $request->user()->id && !$request->user()->isAdmin()) {
            abort(403);
        }
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'is_active' => 'sometimes|boolean',
            'reward_gold' => 'sometimes|integer|min:0',
            'reward_xp' => 'sometimes|integer|min:0',
        ]);
        $quest->update($validated);
        return new QuestResource($quest);
    }

    public function destroyQuest(Request $request, Quest $quest)
    {
        if ($quest->commander_id !== $request->user()->id && !$request->user()->isAdmin()) {
            abort(403);
        }
        $quest->delete();
        return response()->noContent();
    }

    public function approveEntry(Request $request, QuestEntry $entry)
    {
        $quest = $entry->quest;
        if ($quest->commander_id !== $request->user()->id && !$request->user()->isAdmin()) {
            abort(403);
        }
        $entry->update(['status' => 'completed', 'completed_at' => now()]);
        // Award XP and gold
        $profile = $entry->user->knightProfile;
        if ($profile) {
            $profile->increment('xp', $quest->reward_xp);
            $profile->increment('gold', $quest->reward_gold);
        }
        return response()->json(['message' => 'Quest entry approved']);
    }
}
