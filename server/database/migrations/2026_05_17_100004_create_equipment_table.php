<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('equipment_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->timestamps();
        });

        Schema::create('equipment', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('equipment_categories')->cascadeOnDelete();
            $table->string('name');
            $table->string('slot'); // helmet|chest|legs|weapon|shield|accessory
            $table->string('tier')->default('common'); // common|uncommon|rare|legendary
            $table->integer('atk_bonus')->default(0);
            $table->integer('def_bonus')->default(0);
            $table->integer('agi_bonus')->default(0);
            $table->integer('hp_bonus')->default(0);
            $table->integer('weight')->default(1);
            $table->text('description')->nullable();
            $table->string('image')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('equipment');
        Schema::dropIfExists('equipment_categories');
    }
};
