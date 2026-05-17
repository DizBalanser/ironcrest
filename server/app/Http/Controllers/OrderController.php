<?php
namespace App\Http\Controllers;

use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index()
    {
        return OrderResource::collection(Order::with('commander')->withCount('members')->orderByDesc('created_at')->get());
    }

    public function show(Order $order)
    {
        $order->load('commander', 'members')->loadCount('members');
        return new OrderResource($order);
    }

    public function join(Request $request, Order $order)
    {
        $user = $request->user();
        if ($order->members()->where('user_id', $user->id)->exists()) {
            return response()->json(['message' => 'Already a member'], 422);
        }
        $order->members()->attach($user->id, ['joined_at' => now()]);
        return response()->json(['message' => 'Joined order successfully']);
    }

    public function leave(Request $request, Order $order)
    {
        $user = $request->user();
        if ($order->commander_id === $user->id) {
            return response()->json(['message' => 'Commander cannot leave their own order'], 422);
        }
        $order->members()->detach($user->id);
        return response()->json(['message' => 'Left order']);
    }
}
