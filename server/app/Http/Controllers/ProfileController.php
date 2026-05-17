<?php
namespace App\Http\Controllers;

use App\Models\KnightProfile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

class ProfileController extends Controller
{
    public function me(Request $request)
    {
        $user = $request->user();
        $user->load('knightProfile');
        return response()->json($user);
    }

    public function updateProfile(Request $request)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $request->user()->id,
            'avatar' => 'nullable|string',
        ]);
        $request->user()->update($validated);
        return response()->json($request->user());
    }

    public function updatePassword(Request $request)
    {
        $validated = $request->validate([
            'current_password' => 'required|current_password',
            'password' => ['required', 'confirmed', Password::defaults()],
        ]);
        $request->user()->update(['password' => Hash::make($validated['password'])]);
        return response()->json(['message' => 'Password updated']);
    }

    public function knightProfile(Request $request)
    {
        $profile = $request->user()->knightProfile;
        if (!$profile) {
            $profile = KnightProfile::create([
                'user_id' => $request->user()->id,
                'display_name' => $request->user()->name,
            ]);
        }
        return response()->json($profile);
    }

    public function updateKnightProfile(Request $request)
    {
        $validated = $request->validate([
            'display_name' => 'sometimes|string|max:255',
            'bio' => 'nullable|string',
        ]);
        $profile = $request->user()->knightProfile;
        if (!$profile) {
            $validated['user_id'] = $request->user()->id;
            $validated['display_name'] = $validated['display_name'] ?? $request->user()->name;
            $profile = KnightProfile::create($validated);
        } else {
            $profile->update($validated);
        }
        return response()->json($profile);
    }
}
