<?php

namespace Database\Factories;

use App\Models\ProjectCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<ProjectCategory> */
class ProjectCategoryFactory extends Factory
{
    protected $model = ProjectCategory::class;

    public function definition(): array
    {
        $name = fake()->unique()->words(2, true);

        return [
            'name' => ucwords($name),
            'slug' => Str::slug($name),
            'description' => fake()->sentence(15),
            'image' => 'project-categories/' . Str::slug($name) . '.jpg',
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 20),
            'meta_title' => ucwords($name) . ' Projects | Bindaas Garden',
            'meta_description' => fake()->sentence(18),
            'og_image' => null,
        ];
    }
}