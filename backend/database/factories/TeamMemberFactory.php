<?php

namespace Database\Factories;

use App\Models\TeamMember;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<TeamMember> */
class TeamMemberFactory extends Factory
{
    protected $model = TeamMember::class;

    public function definition(): array
    {
        $name = fake()->unique()->name();

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'role' => fake()->randomElement(['Landscape Designer', 'Horticulturist', 'Project Manager', 'Plant Specialist', 'Garden Consultant']),
            'bio' => fake()->paragraph(2),
            'email' => fake()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'image' => 'team/' . Str::slug($name) . '.jpg',
            'social_links' => [
                'linkedin' => 'https://linkedin.com/in/' . Str::slug($name),
                'instagram' => 'https://instagram.com/' . Str::slug($name),
            ],
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 20),
        ];
    }
}