<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('loadouts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->text('description')->nullable();
            $table->integer('total_atk')->default(0);
            $table->integer('total_def')->default(0);
            $table->integer('total_weight')->default(0);
            $table->timestamps();
        });

        Schema::create('loadout_items', function (Blueprint $table) {
            $table->foreignId('loadout_id')->constrained()->cascadeOnDelete();
            $table->foreignId('equipment_id')->constrained('equipment')->cascadeOnDelete();
            $table->string('slot'); // helmet|chest|legs|weapon|shield|accessory
            $table->integer('order_index')->default(0);
            $table->unique(['loadout_id', 'slot']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('loadout_items');
        Schema::dropIfExists('loadouts');
    }
};
