<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\CommanderController;
use App\Http\Controllers\EquipmentController;
use App\Http\Controllers\JournalEntryController;
use App\Http\Controllers\LoadoutController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\QuestController;
use App\Http\Controllers\QuestEntryController;
use Illuminate\Support\Facades\Route;

// ── Public ──
Route::get('/quests', [QuestController::class, 'index']);
Route::get('/quests/{quest}', [QuestController::class, 'show']);
Route::get('/equipment', [EquipmentController::class, 'index']);
Route::get('/equipment/{equipment}', [EquipmentController::class, 'show']);
Route::get('/equipment-categories', [EquipmentController::class, 'categories']);
Route::get('/orders', [OrderController::class, 'index']);
Route::get('/orders/{order}', [OrderController::class, 'show']);

// ── Auth routes (login/register/logout) ──
require __DIR__.'/auth.php';

// ── Authenticated ──
Route::middleware('auth:sanctum')->group(function () {
    // Profile
    Route::get('/me', [ProfileController::class, 'me']);
    Route::put('/profile', [ProfileController::class, 'updateProfile']);
    Route::put('/profile/password', [ProfileController::class, 'updatePassword']);
    Route::get('/knight-profile', [ProfileController::class, 'knightProfile']);
    Route::put('/knight-profile', [ProfileController::class, 'updateKnightProfile']);

    // Orders join/leave
    Route::post('/orders/{order}/join', [OrderController::class, 'join']);
    Route::delete('/orders/{order}/leave', [OrderController::class, 'leave']);

    // Quest Entries
    Route::get('/quest-entries', [QuestEntryController::class, 'index']);
    Route::post('/quest-entries', [QuestEntryController::class, 'store']);
    Route::get('/quest-entries/{questEntry}', [QuestEntryController::class, 'show']);
    Route::patch('/quest-entries/{questEntry}', [QuestEntryController::class, 'update']);
    Route::delete('/quest-entries/{questEntry}', [QuestEntryController::class, 'destroy']);

    // Loadouts (owner-scoped)
    Route::get('/loadouts', [LoadoutController::class, 'index']);
    Route::post('/loadouts', [LoadoutController::class, 'store']);
    Route::get('/loadouts/{loadout}', [LoadoutController::class, 'show']);
    Route::patch('/loadouts/{loadout}', [LoadoutController::class, 'update']);
    Route::put('/loadouts/{loadout}/items', [LoadoutController::class, 'replaceItems']);
    Route::delete('/loadouts/{loadout}', [LoadoutController::class, 'destroy']);

    // Journal (owner-scoped)
    Route::get('/journal', [JournalEntryController::class, 'index']);
    Route::post('/journal', [JournalEntryController::class, 'store']);
    Route::get('/journal/{journalEntry}', [JournalEntryController::class, 'show']);
    Route::patch('/journal/{journalEntry}', [JournalEntryController::class, 'update']);
    Route::delete('/journal/{journalEntry}', [JournalEntryController::class, 'destroy']);

    // ── Commander ──
    Route::middleware('role:commander,admin')->prefix('commander')->group(function () {
        Route::get('/order', [CommanderController::class, 'myOrder']);
        Route::post('/order', [CommanderController::class, 'createOrder']);
        Route::patch('/order', [CommanderController::class, 'updateOrder']);
        Route::get('/order/roster', [CommanderController::class, 'roster']);
        Route::get('/quests', [CommanderController::class, 'myQuests']);
        Route::post('/quests', [CommanderController::class, 'storeQuest']);
        Route::patch('/quests/{quest}', [CommanderController::class, 'updateQuest']);
        Route::delete('/quests/{quest}', [CommanderController::class, 'destroyQuest']);
        Route::post('/approve/{entry}', [CommanderController::class, 'approveEntry']);
    });

    // ── Admin ──
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/users', [AdminController::class, 'users']);
        Route::patch('/users/{user}', [AdminController::class, 'updateUser']);
        Route::delete('/users/{user}', [AdminController::class, 'deleteUser']);
        Route::post('/equipment', [AdminController::class, 'storeEquipment']);
        Route::patch('/equipment/{equipment}', [AdminController::class, 'updateEquipment']);
        Route::delete('/equipment/{equipment}', [AdminController::class, 'deleteEquipment']);
        Route::get('/reports', [AdminController::class, 'reports']);
    });
});
