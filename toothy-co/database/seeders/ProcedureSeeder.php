<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProcedureSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Procedure::create([
            'procedure_name' => 'Teeth Cleaning',
            'estimated_cost' => 150.00,
            'description' => 'Standard professional cleaning.'
        ]);
    }
}
