<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('knight_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('display_name');
            $table->string('rank')->default('squire'); // squire|knight|elite|champion
            $table->integer('base_atk')->default(10);
            $table->integer('base_def')->default(10);
            $table->integer('base_agi')->default(10);
            $table->integer('base_hp')->default(100);
            $table->integer('xp')->default(0);
            $table->integer('gold')->default(0);
            $table->text('bio')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('knight_profiles');
    }
};
