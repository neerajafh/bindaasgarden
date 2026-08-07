<?php

namespace Database\Factories;

use App\Models\Project;
use App\Models\ProjectCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Project> */
class ProjectFactory extends Factory
{
    protected $model = Project::class;

    public function definition(): array
    {
        $title = fake()->unique()->sentence(3);

        return [
            'project_category_id' => ProjectCategory::factory(),
            'title' => rtrim($title, '.'),
            'slug' => Str::slug($title),
            'short_description' => fake()->sentence(14),
            'description' => fake()->paragraphs(4, true),
            'location' => fake()->city() . ', ' . fake()->state(),
            'client_name' => fake()->company(),
            'completed_at' => fake()->dateTimeBetween('-2 years', 'now'),
            'cover_image' => 'projects/' . Str::slug($title) . '.jpg',
            'is_featured' => fake()->boolean(40),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 40),
            'meta_title' => rtrim($title, '.') . ' | Bindaas Garden',
            'meta_description' => fake()->sentence(18),
            'og_image' => null,
        ];
    }
}