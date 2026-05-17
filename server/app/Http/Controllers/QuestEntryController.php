<?php
namespace App\Http\Controllers;

use App\Http\Resources\QuestEntryResource;
use App\Models\QuestEntry;
use Illuminate\Http\Request;

class QuestEntryController extends Controller
{
    public function index(Request $request)
    {
        $entries = QuestEntry::where('user_id', $request->user()->id)->with('quest')->orderByDesc('created_at')->get();
        return QuestEntryResource::collection($entries);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'quest_id' => 'required|exists:quests,id',
            'party_role' => 'nullable|string|in:tank,dps,support',
        ]);

        // Check not already registered
        if (QuestEntry::where('user_id', $request->user()->id)->where('quest_id', $validated['quest_id'])->exists()) {
            return response()->json(['message' => 'Already registered for this quest'], 422);
        }

        $validated['user_id'] = $request->user()->id;
        $validated['status'] = 'registered';
        $entry = QuestEntry::create($validated);
        $entry->load('quest');
        return new QuestEntryResource($entry);
    }

    public function show(QuestEntry $questEntry)
    {
        $this->authorize('view', $questEntry);
        $questEntry->load('quest');
        return new QuestEntryResource($questEntry);
    }

    public function update(Request $request, QuestEntry $questEntry)
    {
        $this->authorize('update', $questEntry);
        $validated = $request->validate([
            'status' => 'sometimes|in:registered,active,completed,failed',
            'party_role' => 'nullable|string|in:tank,dps,support',
        ]);
        $questEntry->update($validated);
        return new QuestEntryResource($questEntry);
    }

    public function destroy(QuestEntry $questEntry)
    {
        $this->authorize('delete', $questEntry);
        $questEntry->delete();
        return response()->noContent();
    }
}
