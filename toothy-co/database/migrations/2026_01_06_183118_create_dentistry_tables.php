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
        // 1. Users Table
        Schema::create('users', function (Blueprint $table) {
            $table->id('user_id'); 
            $table->string('full_name');
            $table->string('email')->unique();
            $table->string('phone')->nullable();
            $table->text('address')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('role')->default('patient'); // patient / dentist / admin
            $table->string('username')->unique();
            $table->string('password_hash');
            $table->timestamps(); // Handles created_at and updated_at automatically
        });

        // 2. Procedures Table
        Schema::create('procedures', function (Blueprint $table) {
            $table->id('procedure_id');
            $table->string('procedure_name');
            $table->text('description')->nullable();
            $table->decimal('estimated_cost', 10, 2);
        });

        // 3. Appointment Limits
        Schema::create('appointment_limits', function (Blueprint $table) {
            $table->id('limit_id');
            $table->date('appointment_date');
            $table->integer('max_slots');
        });

        // 4. Appointments Table
        Schema::create('appointments', function (Blueprint $table) {
            $table->id('appointment_id');
            $table->foreignId('patient_id')->constrained('users', 'user_id');
            $table->foreignId('dentist_id')->nullable()->constrained('users', 'user_id');
            $table->foreignId('procedure_id')->constrained('procedures', 'procedure_id');
            $table->date('appointment_date');
            $table->string('time_slot');
            $table->string('status')->default('pending'); // pending/approved/completed/cancelled
            $table->text('notes')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });

        // 5. Dentist Availability
        Schema::create('dentist_availability', function (Blueprint $table) {
            $table->id('availability_id');
            $table->foreignId('dentist_id')->constrained('users', 'user_id');
            $table->date('available_date');
            $table->string('time_slot');
            $table->string('status')->default('available');
        });

        // 6. Treatment Records
        Schema::create('treatment_records', function (Blueprint $table) {
            $table->id('record_id');
            $table->foreignId('appointment_id')->constrained('appointments', 'appointment_id');
            $table->foreignId('dentist_id')->constrained('users', 'user_id');
            $table->text('treatment_notes');
            $table->timestamp('date_recorded')->useCurrent();
        });

        // 7. Medical History
        Schema::create('patient_medical_history', function (Blueprint $table) {
            $table->id('history_id');
            $table->foreignId('patient_id')->constrained('users', 'user_id');
            $table->string('medical_condition');
            $table->text('details')->nullable();
        });

        // 8. Audit Logs
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id('log_id');
            $table->foreignId('user_id')->nullable()->constrained('users', 'user_id');
            $table->string('action');
            $table->timestamp('timestamp')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('dentistry_tables');
    }
};
