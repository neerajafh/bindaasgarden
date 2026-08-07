<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Project */
class ProjectResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'short_description' => $this->short_description,
            'description' => $this->when(isset($this->description), $this->description),
            'location' => $this->location,
            'client_name' => $this->client_name,
            'completed_at' => optional($this->completed_at)?->toDateString(),
            'cover_image' => $this->cover_image,
            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
            'category' => new ProjectCategoryResource($this->whenLoaded('category')),
            'images' => ProjectImageResource::collection($this->whenLoaded('images')),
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