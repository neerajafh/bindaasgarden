<?php

namespace Database\Factories;

use App\Models\Setting;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Setting> */
class SettingFactory extends Factory
{
    protected $model = Setting::class;

    public function definition(): array
    {
        $key = fake()->unique()->slug(2);

        return [
            'key' => $key,
            'value' => fake()->sentence(),
            'group' => fake()->randomElement(['general', 'seo', 'homepage', 'theme', 'contact']),
            'type' => 'text',
            'label' => ucwords(str_replace('-', ' ', $key)),
            'description' => fake()->sentence(),
        ];
    }
}