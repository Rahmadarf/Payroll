<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('positions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('department_id')->constrained('departments')->cascadeOnDelete();
            $table->string('title', 100);
            $table->enum('level', ['junior', 'mid', 'senior', 'lead', 'manager', 'executive'])->default('mid');
            $table->decimal('base_salary', 12, 2)->nullable();
            $table->timestamps();

            $table->index('department_id');
            $table->index('title');
            $table->index(['department_id', 'title']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('positions');
    }
};