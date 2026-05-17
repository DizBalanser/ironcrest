<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('commander_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('title');
            $table->text('description');
            $table->string('type')->default('solo'); // solo|party
            $table->string('difficulty')->default('easy'); // easy|medium|hard|elite
            $table->string('min_rank')->default('squire'); // squire|knight|elite|champion
            $table->integer('max_party')->default(1);
            $table->integer('reward_gold')->default(0);
            $table->integer('reward_xp')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamp('starts_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quests');
    }
};
