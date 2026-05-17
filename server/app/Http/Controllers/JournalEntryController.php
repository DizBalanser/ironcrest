<?php
namespace App\Http\Controllers;

use App\Http\Resources\JournalEntryResource;
use App\Models\JournalEntry;
use Illuminate\Http\Request;

class JournalEntryController extends Controller
{
    public function index(Request $request)
    {
        return JournalEntryResource::collection(
            JournalEntry::where('user_id', $request->user()->id)->with('quest')->orderByDesc('entry_date')->get()
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'quest_id' => 'nullable|exists:quests,id',
            'entry_date' => 'required|date',
            'title' => 'required|string|max:255',
            'mood' => 'required|in:victorious,brave,weary,defeated',
            'notes' => 'nullable|string',
            'is_private' => 'boolean',
        ]);
        $validated['user_id'] = $request->user()->id;
        $entry = JournalEntry::create($validated);
        return new JournalEntryResource($entry);
    }

    public function show(JournalEntry $journalEntry)
    {
        $this->authorize('view', $journalEntry);
        return new JournalEntryResource($journalEntry->load('quest'));
    }

    public function update(Request $request, JournalEntry $journalEntry)
    {
        $this->authorize('update', $journalEntry);
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'mood' => 'sometimes|in:victorious,brave,weary,defeated',
            'notes' => 'nullable|string',
            'is_private' => 'boolean',
        ]);
        $journalEntry->update($validated);
        return new JournalEntryResource($journalEntry);
    }

    public function destroy(JournalEntry $journalEntry)
    {
        $this->authorize('delete', $journalEntry);
        $journalEntry->delete();
        return response()->noContent();
    }
}
