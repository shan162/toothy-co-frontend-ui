<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\User::updateOrCreate(
            ['email' => 'admin@toothyco.com'], // The check
            [
                'full_name' => 'Admin User',
                'username' => 'admin',
                'role' => 'admin',
                'password_hash' => bcrypt('password123'),
            ]
        );
    
        \App\Models\User::create([
            'full_name' => 'Dr. Smith',
            'email' => 'drsmith@toothyco.com',
            'username' => 'dentist_smith',
            'role' => 'dentist',
            'password_hash' => bcrypt('password123'),
        ]);
    }
}
