<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Plant */
class PlantResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'scientific_name' => $this->scientific_name,
            'short_description' => $this->short_description,
            'description' => $this->when(isset($this->description), $this->description),
            'care_level' => $this->care_level,
            'light_requirement' => $this->light_requirement,
            'water_requirement' => $this->water_requirement,
            'price' => $this->price,
            'image' => $this->image,
            'gallery' => $this->gallery,
            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
            'seo' => [
                'meta_title' => $this->meta_title,
                'meta_description' => $this->meta_description,
                'og_image' => $this->og_image,
            ],
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}