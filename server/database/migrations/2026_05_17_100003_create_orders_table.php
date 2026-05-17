<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('commander_id')->constrained('users')->cascadeOnDelete();
            $table->string('name')->unique();
            $table->text('motto')->nullable();
            $table->string('emblem')->nullable();
            $table->boolean('is_recruiting')->default(true);
            $table->timestamps();
        });

        Schema::create('order_members', function (Blueprint $table) {
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->timestamp('joined_at')->useCurrent();
            $table->unique(['order_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_members');
        Schema::dropIfExists('orders');
    }
};
